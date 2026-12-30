const canvas = document.getElementById("flight-map");
const ctx = canvas.getContext("2d");
const angleInput = document.getElementById("angle");
const speedInput = document.getElementById("speed");
const angleValue = document.getElementById("angle-value");
const speedValue = document.getElementById("speed-value");
const statusMessage = document.getElementById("flight-status");
const bestSpeedOutput = document.getElementById("best-speed");
const bestSpeedKey = "gravitySlingshotBestSpeed";
const start = { x: 70, y: 490 };
const planet = { x: 460, y: 300, radius: 68 };
const target = { x: 830, y: 130, radius: 58 };
const gravity = 6000;
let trajectory = [];
let flightResult = null;
let bestSpeed = Number(localStorage.getItem(bestSpeedKey)) || Infinity;

function updateControls() {
    angleValue.textContent = `${Number(angleInput.value)}°`;
    speedValue.textContent = `${Number(speedInput.value).toFixed(1)} units`;
    drawMap();
}

function simulate(angleDegrees, launchSpeed) {
    const radians = angleDegrees * Math.PI / 180;
    let x = start.x;
    let y = start.y;
    let vx = launchSpeed * Math.cos(radians);
    let vy = launchSpeed * Math.sin(radians);
    const path = [{ x, y }];
    let nearest = Infinity;
    let collision = false;
    let reached = false;

    for (let step = 0; step < 260; step++) {
        const dx = planet.x - x;
        const dy = planet.y - y;
        const distance = Math.hypot(dx, dy);
        if (distance < planet.radius + 10) {
            collision = true;
            break;
        }

        const acceleration = gravity / (distance * distance);
        vx += acceleration * dx / distance;
        vy += acceleration * dy / distance;
        x += vx;
        y += vy;
        path.push({ x, y });

        const targetDistance = Math.hypot(target.x - x, target.y - y);
        nearest = Math.min(nearest, targetDistance);
        if (targetDistance <= target.radius) {
            reached = true;
            break;
        }
        if (x < -20 || x > canvas.width + 20 || y < -20 || y > canvas.height + 20) break;
    }

    return { path, reached: reached && !collision, collision, nearest };
}

function drawMap() {
    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#08091f";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(174, 166, 255, 0.07)";
    ctx.lineWidth = 1;
    for (let x = 20; x < width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }
    for (let y = 20; y < height; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }

    for (let i = 0; i < 75; i++) {
        const x = (i * 137 + 41) % width;
        const y = (i * 83 + 17) % height;
        ctx.fillStyle = i % 9 === 0 ? "rgba(143,234,255,.75)" : "rgba(232,232,255,.42)";
        ctx.fillRect(x, y, i % 9 === 0 ? 2 : 1, i % 9 === 0 ? 2 : 1);
    }

    ctx.strokeStyle = "rgba(145, 239, 202, 0.26)";
    ctx.setLineDash([6, 7]);
    ctx.beginPath();
    ctx.arc(target.x, target.y, target.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = "#91efca";
    ctx.beginPath();
    ctx.arc(target.x, target.y, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#91efca";
    ctx.font = "bold 12px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("TARGET GATE", target.x, target.y - target.radius - 11);

    const planetGlow = ctx.createRadialGradient(planet.x, planet.y, 16, planet.x, planet.y, 150);
    planetGlow.addColorStop(0, "rgba(172, 142, 255, 0.6)");
    planetGlow.addColorStop(1, "rgba(111, 81, 194, 0)");
    ctx.fillStyle = planetGlow;
    ctx.beginPath();
    ctx.arc(planet.x, planet.y, 150, 0, Math.PI * 2);
    ctx.fill();
    const surface = ctx.createLinearGradient(planet.x - 60, planet.y - 60, planet.x + 65, planet.y + 65);
    surface.addColorStop(0, "#d5b9ff");
    surface.addColorStop(0.45, "#856fd4");
    surface.addColorStop(1, "#392f81");
    ctx.fillStyle = surface;
    ctx.beginPath();
    ctx.arc(planet.x, planet.y, planet.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(226, 214, 255, 0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(planet.x, planet.y, planet.radius + 16, 18, -0.18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#d9d4ff";
    ctx.fillText("GAS GIANT", planet.x, planet.y + planet.radius + 36);

    ctx.fillStyle = "#ffe08a";
    ctx.beginPath();
    ctx.arc(start.x, start.y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff4c9";
    ctx.fillText("SPACECRAFT", start.x + 5, start.y + 27);

    if (trajectory.length) {
        ctx.beginPath();
        ctx.moveTo(trajectory[0].x, trajectory[0].y);
        trajectory.slice(1).forEach(point => ctx.lineTo(point.x, point.y));
        ctx.strokeStyle = flightResult && flightResult.reached ? "#91efca" : "#8feaff";
        ctx.lineWidth = 3;
        ctx.shadowColor = ctx.strokeStyle;
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.shadowBlur = 0;
        const last = trajectory[trajectory.length - 1];
        ctx.fillStyle = "#fff3a3";
        ctx.beginPath();
        ctx.arc(last.x, last.y, 6, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.textAlign = "left";
}

function launch() {
    const result = simulate(Number(angleInput.value), Number(speedInput.value));
    trajectory = result.path;
    flightResult = result;

    if (result.reached) {
        const speed = Number(speedInput.value);
        statusMessage.textContent = `Beacon reached! Flyby complete at ${speed.toFixed(1)} units.`;
        statusMessage.className = "flight-status success";
        bestSpeed = Math.min(bestSpeed, speed);
        localStorage.setItem(bestSpeedKey, String(bestSpeed));
        bestSpeedOutput.textContent = `${bestSpeed.toFixed(1)} units`;
    } else if (result.collision) {
        statusMessage.textContent = "Flyby too close! Adjust the angle or speed to clear the planet.";
        statusMessage.className = "flight-status failure";
    } else {
        statusMessage.textContent = `The spacecraft missed the gate by about ${Math.round(result.nearest)} map units. Adjust your launch and try again.`;
        statusMessage.className = "flight-status failure";
    }
    drawMap();
}

function resetFlight() {
    angleInput.value = "0";
    speedInput.value = "7.5";
    trajectory = [];
    flightResult = null;
    statusMessage.textContent = "The blue planet's gravity will curve your trajectory.";
    statusMessage.className = "flight-status";
    updateControls();
}

angleInput.addEventListener("input", updateControls);
speedInput.addEventListener("input", updateControls);
document.getElementById("launch").addEventListener("click", launch);
document.getElementById("reset").addEventListener("click", resetFlight);

if (Number.isFinite(bestSpeed)) bestSpeedOutput.textContent = `${bestSpeed.toFixed(1)} units`;
updateControls();
