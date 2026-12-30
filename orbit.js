const canvas = document.getElementById("orbitCanvas");
const ctx = canvas.getContext("2d");
const altitudeInput = document.getElementById("altitude");
const velocityInput = document.getElementById("velocity");
const altitudeOutput = document.getElementById("altitudeOutput");
const velocityOutput = document.getElementById("velocityOutput");
const idealSpeedOutput = document.getElementById("idealSpeed");
const launchButton = document.getElementById("launchButton");
const resetButton = document.getElementById("resetButton");
const statusText = document.getElementById("statusText");
const flightReadout = document.getElementById("flightReadout");
const bestScoreOutput = document.getElementById("bestScore");

const earthRadius = 6371;
const earthMu = 398600.4418;
const atmosphereLimit = 120;
const physicsStep = 5;
const simulationRate = 1000;
let width = 0;
let height = 0;
let dpr = 1;
let running = false;
let finished = false;
let lastFrame = 0;
let accumulator = 0;
let simulationTime = 0;
let targetRadius = 0;
let targetPeriod = 0;
let x = 0;
let y = 0;
let vx = 0;
let vy = 0;
let previousAngle = 0;
let angleProgress = 0;
let maxDeviation = 0;
let trajectory = [];
let currentAltitude = 0;
let currentVelocity = 0;
let bestScore = Number(localStorage.getItem("orbitArchitectBestScore") || 0);

function chosenAltitude() {
    return Number(altitudeInput.value);
}

function chosenVelocity() {
    return Number(velocityInput.value);
}

function circularSpeed(altitude = chosenAltitude()) {
    return Math.sqrt(earthMu / (earthRadius + altitude));
}

function updateSetupReadouts() {
    altitudeOutput.textContent = `${chosenAltitude()} km`;
    velocityOutput.textContent = `${chosenVelocity().toFixed(2)} km/s`;
    idealSpeedOutput.textContent = `${circularSpeed().toFixed(2)} km/s`;
}

function updateBestScore() {
    bestScoreOutput.textContent = bestScore ? `Best score · ${bestScore}` : "Best score · —";
}

function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
}

function resetSimulation() {
    running = false;
    finished = false;
    accumulator = 0;
    simulationTime = 0;
    targetRadius = earthRadius + chosenAltitude();
    targetPeriod = 2 * Math.PI * Math.sqrt(Math.pow(targetRadius, 3) / earthMu);
    x = 0;
    y = -targetRadius;
    vx = 0;
    vy = 0;
    previousAngle = Math.atan2(y, x);
    angleProgress = 0;
    maxDeviation = 0;
    trajectory = [];
    currentAltitude = chosenAltitude();
    currentVelocity = chosenVelocity();
    altitudeInput.disabled = false;
    velocityInput.disabled = false;
    document.getElementById("setIdeal").disabled = false;
    launchButton.disabled = false;
    launchButton.textContent = "Launch orbit test →";
    statusText.textContent = "Set your orbit parameters.";
    flightReadout.textContent = "READY · 1,000× SIM TIME";
    draw();
}

function launch() {
    resetSimulation();
    currentVelocity = chosenVelocity();
    vx = currentVelocity;
    vy = 0;
    running = true;
    lastFrame = performance.now();
    altitudeInput.disabled = true;
    velocityInput.disabled = true;
    document.getElementById("setIdeal").disabled = true;
    launchButton.disabled = true;
    launchButton.textContent = "Orbit test running…";
    statusText.textContent = "Tracking the satellite…";
}

function accelerationAt(px, py) {
    const radius = Math.hypot(px, py);
    const factor = -earthMu / Math.pow(radius, 3);
    return { x: factor * px, y: factor * py };
}

function finish(success, message) {
    if (!running) return;
    running = false;
    finished = true;
    launchButton.disabled = false;
    launchButton.textContent = "Launch another test →";

    if (success) {
        const score = Math.max(0, Math.round(1000 - Math.abs(currentVelocity - circularSpeed()) * 1200));
        if (score > bestScore) {
            bestScore = score;
            localStorage.setItem("orbitArchitectBestScore", String(bestScore));
        }
        statusText.textContent = `${message} Score: ${score}.`;
    } else {
        statusText.textContent = message;
    }

    flightReadout.textContent = success ? "ORBIT ACHIEVED" : "TEST COMPLETE";
    updateBestScore();
}

function simulateStep(dt) {
    const startAcceleration = accelerationAt(x, y);
    const nextX = x + vx * dt + 0.5 * startAcceleration.x * dt * dt;
    const nextY = y + vy * dt + 0.5 * startAcceleration.y * dt * dt;
    const endAcceleration = accelerationAt(nextX, nextY);
    vx += 0.5 * (startAcceleration.x + endAcceleration.x) * dt;
    vy += 0.5 * (startAcceleration.y + endAcceleration.y) * dt;
    x = nextX;
    y = nextY;
    simulationTime += dt;
    trajectory.push({ x, y });
    if (trajectory.length > 2400) trajectory.shift();

    const radius = Math.hypot(x, y);
    currentAltitude = radius - earthRadius;
    maxDeviation = Math.max(maxDeviation, Math.abs(radius - targetRadius));
    const angle = Math.atan2(y, x);
    let delta = angle - previousAngle;
    if (delta > Math.PI) delta -= 2 * Math.PI;
    if (delta < -Math.PI) delta += 2 * Math.PI;
    angleProgress += delta;
    previousAngle = angle;
    flightReadout.textContent = `${Math.min(100, angleProgress / (Math.PI * 2) * 100).toFixed(0)}% ORBIT · ${Math.floor(simulationTime)}s SIM`;

    if (currentAltitude < atmosphereLimit) {
        finish(false, "Re-entry: the orbit dipped into the atmosphere. Increase launch speed.");
        return;
    }

    const energy = 0.5 * (vx * vx + vy * vy) - earthMu / radius;
    if (radius > earthRadius * 4 && energy >= 0) {
        finish(false, "Escape trajectory: the satellite has enough energy to leave Earth orbit.");
        return;
    }

    if (angleProgress >= Math.PI * 2) {
        const allowedDeviation = Math.max(90, targetRadius * 0.018);
        if (maxDeviation <= allowedDeviation) {
            finish(true, "Stable circular orbit established.");
        } else {
            finish(false, "Orbit too elliptical. Tune the launch speed closer to the ideal.");
        }
        return;
    }

    if (simulationTime > targetPeriod * 2.5) {
        finish(false, "Orbit not stable yet. Adjust the velocity and run another test.");
    }
}

function drawEarth(cx, cy, scale) {
    const radius = earthRadius * scale;
    const gradient = ctx.createRadialGradient(cx - radius * 0.32, cy - radius * 0.38, radius * 0.08, cx, cy, radius);
    gradient.addColorStop(0, "#70c6e7");
    gradient.addColorStop(0.55, "#2864a5");
    gradient.addColorStop(1, "#101c54");
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.shadowColor = "rgba(80, 175, 255, 0.4)";
    ctx.shadowBlur = 22;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.96, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = "rgba(117, 205, 164, 0.35)";
    ctx.beginPath();
    ctx.ellipse(cx - radius * 0.28, cy - radius * 0.14, radius * 0.28, radius * 0.12, -0.5, 0, Math.PI * 2);
    ctx.ellipse(cx + radius * 0.27, cy + radius * 0.25, radius * 0.22, radius * 0.1, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = "rgba(178, 222, 255, 0.4)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
}

function drawSatellite(px, py, scale, cx, cy) {
    const sx = cx + px * scale;
    const sy = cy + py * scale;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(Math.atan2(vy, vx) + Math.PI / 2);
    ctx.fillStyle = "#e9e9ff";
    ctx.strokeStyle = "#78e7ef";
    ctx.lineWidth = 1.5;
    ctx.shadowColor = "#78e7ef";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(0, -9);
    ctx.lineTo(6, 6);
    ctx.lineTo(0, 3);
    ctx.lineTo(-6, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
}

function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#060611";
    ctx.fillRect(0, 0, width, height);
    if (!width || !height) return;

    const maxOrbitRadius = earthRadius + 2200;
    const scale = Math.min(width, height) * 0.39 / maxOrbitRadius;
    const cx = width * 0.5;
    const cy = height * 0.52;

    for (let index = 0; index < 85; index++) {
        const starX = (index * 127.13 + 19) % width;
        const starY = (index * 71.77 + 31) % height;
        ctx.globalAlpha = 0.18 + (index % 4) * 0.1;
        ctx.fillStyle = "#dfe6ff";
        ctx.fillRect(starX, starY, index % 9 === 0 ? 2 : 1, index % 9 === 0 ? 2 : 1);
    }
    ctx.globalAlpha = 1;

    const radius = earthRadius + chosenAltitude();
    const targetPx = radius * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, targetPx, 0, Math.PI * 2);
    ctx.setLineDash([6, 7]);
    ctx.strokeStyle = "rgba(120, 231, 239, 0.65)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);

    if (trajectory.length > 1) {
        ctx.beginPath();
        trajectory.forEach((point, index) => {
            const px = cx + point.x * scale;
            const py = cy + point.y * scale;
            if (index === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        });
        ctx.strokeStyle = "rgba(173, 151, 255, 0.82)";
        ctx.lineWidth = 1.8;
        ctx.stroke();
    }

    drawEarth(cx, cy, scale);

    const markerX = cx;
    const markerY = cy - targetPx;
    ctx.beginPath();
    ctx.arc(markerX, markerY, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#78e7ef";
    ctx.shadowColor = "#78e7ef";
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.shadowBlur = 0;

    if (running || finished) {
        drawSatellite(x, y, scale, cx, cy);
    } else {
        drawSatellite(0, -radius, scale, cx, cy);
    }

    ctx.fillStyle = "rgba(177, 229, 244, 0.8)";
    ctx.font = "700 11px Segoe UI, Arial";
    ctx.textAlign = "left";
    ctx.fillText(`${chosenAltitude()} km target`, cx + targetPx * 0.68, cy - targetPx * 0.72);
}

function loop(time) {
    if (running) {
        const elapsed = Math.min((time - lastFrame) / 1000, 0.05);
        lastFrame = time;
        accumulator += elapsed * simulationRate;
        while (accumulator >= physicsStep && running) {
            simulateStep(physicsStep);
            accumulator -= physicsStep;
        }
    }
    draw();
    requestAnimationFrame(loop);
}

altitudeInput.addEventListener("input", () => {
    updateSetupReadouts();
    if (!running) resetSimulation();
});
velocityInput.addEventListener("input", updateSetupReadouts);

document.getElementById("setIdeal").addEventListener("click", () => {
    const minimum = Number(velocityInput.min);
    const suggested = Math.round(circularSpeed() * 100) / 100;
    velocityInput.value = String(Math.max(minimum, Math.min(Number(velocityInput.max), suggested)));
    updateSetupReadouts();
});

launchButton.addEventListener("click", launch);
resetButton.addEventListener("click", resetSimulation);
window.addEventListener("resize", resize);

updateSetupReadouts();
updateBestScore();
resetSimulation();
resize();
requestAnimationFrame(loop);
