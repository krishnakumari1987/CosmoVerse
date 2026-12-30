const canvas = document.getElementById("landingCanvas");
const ctx = canvas.getContext("2d");
const overlay = document.getElementById("overlay");
const startButton = document.getElementById("startButton");
const overlayKicker = document.getElementById("overlayKicker");
const overlayTitle = document.getElementById("overlayTitle");
const overlayCopy = document.getElementById("overlayCopy");
const altitudeReadout = document.getElementById("altitudeReadout");
const speedReadout = document.getElementById("speedReadout");
const fuelReadout = document.getElementById("fuelReadout");
const fuelBar = document.getElementById("fuelBar");
const missionStatus = document.getElementById("missionStatus");
const controls = { left: false, right: false, thrust: false };
const keyMap = {
    ArrowLeft: "left", KeyA: "left",
    ArrowRight: "right", KeyD: "right",
    ArrowUp: "thrust", KeyW: "thrust", Space: "thrust"
};
let width = 0;
let height = 0;
let dpr = 1;
let running = false;
let lastFrame = 0;
let lander = { x: 0, y: 0, vx: 0, vy: 0 };
let fuel = 100;
let stars = [];
let terrain = [];

function groundY() { return height * 0.82; }
function padBounds() { return { left: width * 0.64, right: width * 0.79 }; }

function makeTerrain() {
    terrain = [];
    for (let x = 0; x <= width + 30; x += Math.max(24, width / 24)) {
        terrain.push({ x: Math.min(x, width), y: groundY() + Math.sin(x * 0.025) * 13 + Math.cos(x * 0.01) * 9 });
    }
    terrain.push({ x: width, y: groundY() });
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
        lander.x *= width / previousWidth;
        lander.y *= height / previousHeight;
        lander.vx *= width / previousWidth;
        lander.vy *= height / previousHeight;
    } else if (!running) {
        lander.x = width * 0.22;
        lander.y = height * 0.2;
    }
    stars = Array.from({ length: Math.max(45, Math.floor(width * height / 8500)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.76,
        radius: Math.random() * 1.2 + 0.2,
        alpha: Math.random() * 0.55 + 0.15
    }));
    makeTerrain();
    draw();
}

function updateHud() {
    altitudeReadout.textContent = `${Math.max(0, Math.round((groundY() - 24 - lander.y) / 3))} m`;
    speedReadout.textContent = `${(lander.vy / 10).toFixed(1)} m/s`;
    fuelReadout.textContent = `${Math.ceil(fuel)}%`;
    fuelBar.style.width = `${fuel}%`;
}

function resetMission() {
    lander = { x: width * 0.22, y: height * 0.2, vx: 0, vy: 0 };
    fuel = 100;
    Object.keys(controls).forEach(key => { controls[key] = false; });
    updateHud();
    missionStatus.textContent = "Land inside the marked zone with low horizontal and vertical speed.";
}

function startMission() {
    resetMission();
    running = true;
    lastFrame = performance.now();
    overlay.classList.add("hidden");
}

function finishMission(safe, message) {
    if (!running) return;
    running = false;
    Object.keys(controls).forEach(key => { controls[key] = false; });
    overlayKicker.textContent = safe ? "Touchdown confirmed" : "Descent ended";
    overlayTitle.textContent = safe ? "A smooth landing!" : "Hard landing.";
    overlayCopy.textContent = safe
        ? `${message} Fuel remaining: ${Math.ceil(fuel)}%.`
        : `${message} Adjust your approach and try again.`;
    startButton.innerHTML = safe ? "Fly another mission <span>→</span>" : "Retry landing <span>→</span>";
    missionStatus.textContent = message;
    overlay.classList.remove("hidden");
}

function update(dt) {
    if (!running) return;
    if (controls.left) lander.vx -= 82 * dt;
    if (controls.right) lander.vx += 82 * dt;
    if (controls.thrust && fuel > 0) {
        lander.vy -= 142 * dt;
        fuel = Math.max(0, fuel - 13 * dt);
    }
    lander.vy += 58 * dt;
    lander.vx = Math.max(-100, Math.min(100, lander.vx));
    lander.vy = Math.max(-95, Math.min(125, lander.vy));
    lander.x += lander.vx * dt;
    lander.y += lander.vy * dt;
    lander.x = Math.max(18, Math.min(width - 18, lander.x));

    const surface = groundY() - 22;
    if (lander.y >= surface) {
        lander.y = surface;
        const pad = padBounds();
        const onPad = lander.x >= pad.left && lander.x <= pad.right;
        const safeSpeed = lander.vy <= 43 && Math.abs(lander.vx) <= 48;
        finishMission(onPad && safeSpeed, !onPad
            ? "The lander missed the marked landing zone."
            : !safeSpeed
                ? "Touchdown speed was too high. Use the engine earlier to slow down."
                : "The lander touched down inside the marked zone at a safe speed.");
    }
    updateHud();
}

function drawTerrain() {
    const base = groundY();
    ctx.beginPath();
    ctx.moveTo(0, height);
    terrain.forEach(point => ctx.lineTo(point.x, point.y));
    ctx.lineTo(width, height);
    ctx.closePath();
    const ground = ctx.createLinearGradient(0, base - 20, 0, height);
    ground.addColorStop(0, "#a94f3d");
    ground.addColorStop(1, "#43242c");
    ctx.fillStyle = ground;
    ctx.fill();
    ctx.strokeStyle = "#ffad79";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, base);
    ctx.lineTo(width, base);
    ctx.stroke();

    for (let i = 0; i < 16; i++) {
        const x = (i * 137 + 41) % width;
        const y = base + 26 + (i * 31) % Math.max(36, height - base - 32);
        ctx.fillStyle = "rgba(25, 13, 20, .32)";
        ctx.beginPath();
        ctx.ellipse(x, y, 12 + i % 4 * 5, 3 + i % 3, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    const pad = padBounds();
    ctx.strokeStyle = "#8ce5e9";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pad.left, base - 3);
    ctx.lineTo(pad.right, base - 3);
    ctx.stroke();
    ctx.fillStyle = "rgba(140,229,233,.75)";
    ctx.font = "700 10px Segoe UI, Arial";
    ctx.textAlign = "center";
    ctx.fillText("LANDING ZONE", (pad.left + pad.right) / 2, base - 12);
    [pad.left + 8, pad.right - 8].forEach(x => {
        ctx.beginPath();
        ctx.moveTo(x, base - 2);
        ctx.lineTo(x - 6, base + 7);
        ctx.lineTo(x + 6, base + 7);
        ctx.closePath();
        ctx.fillStyle = "#8ce5e9";
        ctx.fill();
    });
}

function drawLander() {
    ctx.save();
    ctx.translate(lander.x, lander.y);
    if (running && controls.thrust && fuel > 0) {
        const flicker = 18 + Math.random() * 14;
        ctx.beginPath();
        ctx.moveTo(-7, 17);
        ctx.lineTo(0, 17 + flicker);
        ctx.lineTo(7, 17);
        ctx.closePath();
        ctx.fillStyle = "#ffd879";
        ctx.shadowColor = "#ff8e52";
        ctx.shadowBlur = 16;
        ctx.fill();
    }
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#e8d8c8";
    ctx.strokeStyle = "#fff2dd";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-13, 7);
    ctx.lineTo(-10, -8);
    ctx.lineTo(-5, -15);
    ctx.lineTo(5, -15);
    ctx.lineTo(10, -8);
    ctx.lineTo(13, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#8ce5e9";
    ctx.beginPath();
    ctx.arc(0, -7, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffcf9c";
    ctx.lineWidth = 2;
    [-1, 1].forEach(side => {
        ctx.beginPath();
        ctx.moveTo(side * 9, 8);
        ctx.lineTo(side * 15, 17);
        ctx.lineTo(side * 21, 17);
        ctx.stroke();
    });
    ctx.restore();
}

function draw() {
    ctx.clearRect(0, 0, width, height);
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#171421");
    sky.addColorStop(.72, "#6e3740");
    sky.addColorStop(1, "#a94f3d");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    stars.forEach(star => {
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = "#fff1df";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;

    const planet = ctx.createRadialGradient(width * .73, height * .37, 5, width * .73, height * .37, Math.min(width, height) * .32);
    planet.addColorStop(0, "rgba(255,198,150,.13)");
    planet.addColorStop(1, "rgba(255,198,150,0)");
    ctx.fillStyle = planet;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(37, 21, 33, .3)";
    ctx.beginPath();
    ctx.moveTo(0, height * .69);
    ctx.lineTo(width * .13, height * .58);
    ctx.lineTo(width * .29, height * .68);
    ctx.lineTo(width * .48, height * .56);
    ctx.lineTo(width * .7, height * .68);
    ctx.lineTo(width, height * .55);
    ctx.lineTo(width, height * .85);
    ctx.lineTo(0, height * .85);
    ctx.closePath();
    ctx.fill();

    drawTerrain();
    drawLander();
}

function loop(time) {
    const dt = lastFrame ? Math.min((time - lastFrame) / 1000, .04) : 0;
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
});
window.addEventListener("keyup", event => {
    const control = keyMap[event.code];
    if (control) controls[control] = false;
});
window.addEventListener("blur", () => {
    Object.keys(controls).forEach(key => { controls[key] = false; });
});
document.querySelectorAll("[data-control]").forEach(button => {
    const control = button.dataset.control;
    const release = event => {
        if (event) event.preventDefault();
        controls[control] = false;
    };
    button.addEventListener("pointerdown", event => {
        event.preventDefault();
        controls[control] = true;
        button.setPointerCapture(event.pointerId);
    });
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
});
startButton.addEventListener("click", startMission);
window.addEventListener("resize", resize);
resize();
updateHud();
requestAnimationFrame(loop);
