const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const overlay = document.getElementById("overlay");
const startButton = document.getElementById("startButton");
const overlayKicker = document.getElementById("overlayKicker");
const overlayTitle = document.getElementById("overlayTitle");
const overlayCopy = document.getElementById("overlayCopy");
const timeReadout = document.getElementById("timeReadout");
const fuelReadout = document.getElementById("fuelReadout");
const fuelBar = document.getElementById("fuelBar");
const bestReadout = document.getElementById("bestReadout");

const controls = { left: false, right: false, thrust: false, brake: false };
const keyMap = {
    ArrowLeft: "left", KeyA: "left",
    ArrowRight: "right", KeyD: "right",
    ArrowUp: "thrust", KeyW: "thrust",
    ArrowDown: "brake", KeyS: "brake"
};
const mu = 90000;
const gravitySoftening = 30;
let width = 0;
let height = 0;
let dpr = 1;
let running = false;
let lastFrame = 0;
let remaining = 75;
let fuel = 100;
let ship = { x: 0, y: 0, vx: 0, vy: 0, angle: 0 };
let trail = [];
let stars = [];
let outcomeReason = "";
let bestRescue = Number(localStorage.getItem("blackHoleRescueBest") || 0);

function blackHole() {
    return { x: width * 0.51, y: height * 0.51, radius: Math.min(width, height) * 0.083 };
}

function rescueBeacon() {
    return { x: width * 0.83, y: height * 0.28 };
}

function resize() {
    const previousWidth = width;
    const previousHeight = height;
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (previousWidth && previousHeight && running) {
        const scaleX = width / previousWidth;
        const scaleY = height / previousHeight;
        ship.x *= scaleX;
        ship.y *= scaleY;
        ship.vx *= scaleX;
        ship.vy *= scaleY;
        trail.forEach(point => { point.x *= scaleX; point.y *= scaleY; });
    } else if (!running) {
        ship.x = width * 0.14;
        ship.y = height * 0.72;
        ship.angle = Math.atan2(height * 0.28 - ship.y, width * 0.69);
    }

    stars = Array.from({ length: Math.max(70, Math.floor(width * height / 5500)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.2 + 0.2,
        alpha: Math.random() * 0.65 + 0.2
    }));
    draw();
}

function resetGame() {
    remaining = 75;
    fuel = 100;
    trail = [];
    outcomeReason = "";
    ship = {
        x: width * 0.14,
        y: height * 0.72,
        vx: 0,
        vy: 0,
        angle: Math.atan2(height * 0.28 - height * 0.72, width * 0.69)
    };
    updateHud();
}

function startGame() {
    resetGame();
    running = true;
    lastFrame = performance.now();
    overlay.classList.add("hidden");
}

function updateHud() {
    timeReadout.textContent = `${remaining.toFixed(1)}s`;
    fuelReadout.textContent = `${Math.ceil(fuel)}%`;
    fuelBar.style.width = `${fuel}%`;
    bestReadout.textContent = bestRescue ? `${bestRescue}% fuel` : "—";
}

function finishMission(success, reason) {
    if (!running) return;
    running = false;
    outcomeReason = reason;

    if (success) {
        const fuelScore = Math.max(0, Math.ceil(fuel));
        if (fuelScore > bestRescue) {
            bestRescue = fuelScore;
            localStorage.setItem("blackHoleRescueBest", String(bestRescue));
        }
        overlayKicker.textContent = "Rescue confirmed";
        overlayTitle.textContent = "Crew brought home.";
        overlayCopy.textContent = `${reason} You finished with ${fuelScore}% fuel.`;
        startButton.innerHTML = "Fly another mission <span>→</span>";
    } else {
        overlayKicker.textContent = "Mission ended";
        overlayTitle.textContent = "Rescue failed.";
        overlayCopy.textContent = `${reason} Adjust your flight path and try again.`;
        startButton.innerHTML = "Retry rescue <span>→</span>";
    }

    updateHud();
    overlay.classList.remove("hidden");
}

function update(dt) {
    if (!running) return;
    remaining = Math.max(0, remaining - dt);
    if (remaining === 0) {
        finishMission(false, "The rescue window closed before the probe reached the beacon.");
        return;
    }

    if (controls.left) ship.angle -= 2.9 * dt;
    if (controls.right) ship.angle += 2.9 * dt;

    if (controls.thrust && fuel > 0) {
        ship.vx += Math.cos(ship.angle) * 135 * dt;
        ship.vy += Math.sin(ship.angle) * 135 * dt;
        fuel = Math.max(0, fuel - 7.5 * dt);
    }

    if (controls.brake && fuel > 0) {
        const speed = Math.hypot(ship.vx, ship.vy);
        if (speed > 1) {
            const braking = Math.min(speed, 105 * dt);
            ship.vx -= ship.vx / speed * braking;
            ship.vy -= ship.vy / speed * braking;
            fuel = Math.max(0, fuel - 4.5 * dt);
        }
    }

    const hole = blackHole();
    const dx = hole.x - ship.x;
    const dy = hole.y - ship.y;
    const softenedDistanceSquared = dx * dx + dy * dy + gravitySoftening * gravitySoftening;
    const acceleration = mu / Math.pow(softenedDistanceSquared, 1.5);
    ship.vx += dx * acceleration * dt;
    ship.vy += dy * acceleration * dt;

    const speed = Math.hypot(ship.vx, ship.vy);
    const maxSpeed = 250;
    if (speed > maxSpeed) {
        ship.vx = ship.vx / speed * maxSpeed;
        ship.vy = ship.vy / speed * maxSpeed;
    }

    ship.x += ship.vx * dt;
    ship.y += ship.vy * dt;
    trail.push({ x: ship.x, y: ship.y });
    if (trail.length > 90) trail.shift();

    const beacon = rescueBeacon();
    if (Math.hypot(ship.x - beacon.x, ship.y - beacon.y) < 27) {
        finishMission(true, "Beacon reached.");
        return;
    }

    if (Math.hypot(ship.x - hole.x, ship.y - hole.y) < hole.radius * 0.72) {
        finishMission(false, "The probe crossed the mission's capture boundary.");
        return;
    }

    if (ship.x < -24 || ship.x > width + 24 || ship.y < -24 || ship.y > height + 24) {
        finishMission(false, "The probe drifted out of the rescue sector.");
        return;
    }

    updateHud();
}

function drawBlackHole() {
    const hole = blackHole();
    ctx.save();
    ctx.translate(hole.x, hole.y);
    const glow = ctx.createRadialGradient(0, 0, hole.radius * 0.8, 0, 0, hole.radius * 3.2);
    glow.addColorStop(0, "rgba(10, 7, 24, 0.98)");
    glow.addColorStop(0.35, "rgba(105, 45, 154, 0.18)");
    glow.addColorStop(1, "rgba(5, 6, 18, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, hole.radius * 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(-0.2);
    ctx.beginPath();
    ctx.ellipse(0, 0, hole.radius * 2.45, hole.radius * 0.72, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(237, 130, 201, 0.6)";
    ctx.lineWidth = Math.max(2, hole.radius * 0.12);
    ctx.shadowColor = "#d568d5";
    ctx.shadowBlur = 20;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.ellipse(0, 0, hole.radius * 1.65, hole.radius * 0.43, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 201, 145, 0.72)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, hole.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#03030a";
    ctx.fill();
    ctx.strokeStyle = "rgba(213, 173, 255, 0.8)";
    ctx.lineWidth = 2;
    ctx.shadowColor = "#a574ea";
    ctx.shadowBlur = 14;
    ctx.stroke();
    ctx.restore();
}

function drawBeacon() {
    const beacon = rescueBeacon();
    const pulse = 1 + Math.sin(performance.now() / 260) * 0.14;
    ctx.save();
    ctx.translate(beacon.x, beacon.y);
    ctx.strokeStyle = "rgba(120, 231, 239, 0.42)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, 25 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#78e7ef";
    ctx.shadowColor = "#78e7ef";
    ctx.shadowBlur = 17;
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#d7fbff";
    ctx.font = "700 10px Segoe UI, Arial";
    ctx.textAlign = "center";
    ctx.fillText("RESCUE BEACON", 0, -32);
    ctx.restore();
}

function drawShip() {
    ctx.save();
    ctx.translate(ship.x, ship.y);
    ctx.rotate(ship.angle);
    if (running && controls.thrust && fuel > 0) {
        ctx.beginPath();
        ctx.moveTo(-12, -5);
        ctx.lineTo(-22 - Math.random() * 11, 0);
        ctx.lineTo(-12, 5);
        ctx.fillStyle = "#ffb76a";
        ctx.shadowColor = "#ff7d73";
        ctx.shadowBlur = 12;
        ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.lineTo(-10, -8);
    ctx.lineTo(-6, 0);
    ctx.lineTo(-10, 8);
    ctx.closePath();
    ctx.fillStyle = "rgba(120, 231, 239, 0.28)";
    ctx.strokeStyle = "#d2ffff";
    ctx.lineWidth = 1.5;
    ctx.shadowColor = "#78e7ef";
    ctx.shadowBlur = 9;
    ctx.fill();
    ctx.stroke();
    ctx.restore();
}

function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#060611";
    ctx.fillRect(0, 0, width, height);

    stars.forEach(star => {
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = "#dfe6ff";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;

    const hole = blackHole();
    ctx.strokeStyle = "rgba(140, 120, 203, 0.075)";
    ctx.lineWidth = 1;
    [1.7, 2.5, 3.3].forEach(scale => {
        ctx.beginPath();
        ctx.arc(hole.x, hole.y, hole.radius * scale, 0, Math.PI * 2);
        ctx.stroke();
    });

    drawBlackHole();
    drawBeacon();

    if (trail.length > 1) {
        ctx.beginPath();
        trail.forEach((point, index) => {
            if (index === 0) ctx.moveTo(point.x, point.y);
            else ctx.lineTo(point.x, point.y);
        });
        ctx.strokeStyle = "rgba(120, 231, 239, 0.48)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }

    drawShip();
}

function loop(time) {
    const dt = lastFrame ? Math.min((time - lastFrame) / 1000, 0.035) : 0;
    lastFrame = time;
    update(dt);
    draw();
    requestAnimationFrame(loop);
}

window.addEventListener("keydown", event => {
    const control = keyMap[event.code];
    if (control) {
        event.preventDefault();
        controls[control] = true;
    }
    if (event.code === "Enter" && !running && !overlay.classList.contains("hidden")) startGame();
});

window.addEventListener("keyup", event => {
    const control = keyMap[event.code];
    if (control) controls[control] = false;
});

document.querySelectorAll("[data-control]").forEach(button => {
    const control = button.dataset.control;
    const press = event => { event.preventDefault(); controls[control] = true; };
    const release = event => { event.preventDefault(); controls[control] = false; };
    button.addEventListener("pointerdown", press);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("pointerleave", release);
});

startButton.addEventListener("click", startGame);
window.addEventListener("blur", () => {
    Object.keys(controls).forEach(key => { controls[key] = false; });
});
window.addEventListener("resize", resize);
bestReadout.textContent = bestRescue ? `${bestRescue}% fuel` : "—";
resize();
requestAnimationFrame(loop);
