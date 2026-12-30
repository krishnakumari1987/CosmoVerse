const canvas = document.getElementById("ocean");
const ctx = canvas.getContext("2d");
const batteryBar = document.getElementById("battery-bar");
const batteryValue = document.getElementById("battery-value");
const sampleCount = document.getElementById("sample-count");
const statusMessage = document.getElementById("mission-status");
const width = canvas.width;
const height = canvas.height;
const lander = { x: 78, y: 260 };
const samples = [
    { x: 260, y: 130, label: "SALINITY" },
    { x: 500, y: 405, label: "THERMAL" },
    { x: 770, y: 165, label: "PLUME" }
];
const vents = [
    { x: 390, y: 260, radius: 48 },
    { x: 660, y: 355, radius: 42 }
];
const keys = new Set();
let sub = { x: lander.x, y: lander.y, angle: 0 };
let collected = new Set();
let battery = 100;
let ended = false;
let previousTime = performance.now();

function resetMission() {
    sub = { x: lander.x, y: lander.y, angle: 0 };
    collected = new Set();
    battery = 100;
    ended = false;
    statusMessage.textContent = "Recover the three ocean readings.";
    updateReadouts();
}

function updateReadouts() {
    sampleCount.textContent = `${collected.size} / ${samples.length}`;
    batteryValue.textContent = `${Math.ceil(battery)}%`;
    batteryBar.value = battery;
}

function paintOcean() {
    const water = ctx.createLinearGradient(0, 0, width, height);
    water.addColorStop(0, "#0b2846");
    water.addColorStop(0.52, "#082038");
    water.addColorStop(1, "#101c43");
    ctx.fillStyle = water;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(151, 221, 255, 0.07)";
    ctx.lineWidth = 1;
    for (let x = 25; x < width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }
    for (let y = 25; y < height; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }

    ctx.fillStyle = "rgba(203, 237, 255, 0.72)";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, 0);
    ctx.lineTo(width, 37);
    ctx.quadraticCurveTo(700, 66, 480, 36);
    ctx.quadraticCurveTo(240, 14, 0, 54);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(139, 196, 235, 0.34)";
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(width, height);
    ctx.lineTo(width, height - 31);
    ctx.quadraticCurveTo(600, height - 67, 380, height - 34);
    ctx.quadraticCurveTo(150, height - 13, 0, height - 51);
    ctx.closePath();
    ctx.fill();

    vents.forEach(vent => {
        const glow = ctx.createRadialGradient(vent.x, vent.y, 3, vent.x, vent.y, vent.radius);
        glow.addColorStop(0, "rgba(255, 174, 106, 0.5)");
        glow.addColorStop(1, "rgba(255, 108, 91, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(vent.x, vent.y, vent.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 190, 142, 0.52)";
        ctx.beginPath();
        ctx.arc(vent.x, vent.y, 13, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#ffc18f";
        ctx.font = "12px Segoe UI, sans-serif";
        ctx.fillText("VENT", vent.x - 16, vent.y + 29);
    });

    samples.forEach((sample, index) => {
        const done = collected.has(index);
        ctx.strokeStyle = done ? "rgba(145, 239, 202, 0.35)" : "#a8f3ff";
        ctx.fillStyle = done ? "rgba(145, 239, 202, 0.18)" : "rgba(105, 220, 255, 0.16)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sample.x, sample.y, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = done ? "#91efca" : "#c8f7ff";
        ctx.font = "bold 16px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(done ? "✓" : "✦", sample.x, sample.y + 6);
        ctx.font = "11px Segoe UI, sans-serif";
        ctx.fillText(sample.label, sample.x, sample.y + 39);
    });
    ctx.textAlign = "left";

    ctx.fillStyle = "rgba(143, 234, 255, 0.12)";
    ctx.beginPath();
    ctx.arc(lander.x, lander.y, 35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#9be9ff";
    ctx.fillRect(lander.x - 12, lander.y - 12, 24, 24);
    ctx.fillStyle = "#17304c";
    ctx.fillRect(lander.x - 5, lander.y - 5, 10, 10);
    ctx.fillStyle = "#d6f7ff";
    ctx.font = "11px Segoe UI, sans-serif";
    ctx.fillText("LANDER", lander.x - 24, lander.y + 48);

    ctx.save();
    ctx.translate(sub.x, sub.y);
    ctx.rotate(sub.angle);
    ctx.fillStyle = "#ffe08a";
    ctx.beginPath();
    ctx.moveTo(18, 0);
    ctx.lineTo(-11, -11);
    ctx.lineTo(-7, 0);
    ctx.lineTo(-11, 11);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#73dbff";
    ctx.beginPath();
    ctx.arc(1, 0, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function finish(won, message) {
    ended = true;
    statusMessage.textContent = message;
    if (won) statusMessage.classList.add("success");
}

function tick(now) {
    const delta = Math.min((now - previousTime) / 1000, 0.05);
    previousTime = now;

    if (!ended) {
        let dx = Number(keys.has("right")) - Number(keys.has("left"));
        let dy = Number(keys.has("down")) - Number(keys.has("up"));
        const magnitude = Math.hypot(dx, dy);
        if (magnitude > 0) {
            dx /= magnitude;
            dy /= magnitude;
            sub.angle = Math.atan2(dy, dx);
            sub.x = Math.max(20, Math.min(width - 20, sub.x + dx * 155 * delta));
            sub.y = Math.max(65, Math.min(height - 20, sub.y + dy * 155 * delta));
            const inVent = vents.some(vent => Math.hypot(sub.x - vent.x, sub.y - vent.y) < vent.radius);
            battery = Math.max(0, battery - delta * (inVent ? 14 : 5));
            if (battery === 0) finish(false, "Battery depleted. Restart and steer clear of the vent plumes.");
        }

        samples.forEach((sample, index) => {
            if (!collected.has(index) && Math.hypot(sub.x - sample.x, sub.y - sample.y) < 28) {
                collected.add(index);
                statusMessage.textContent = `${sample.label} reading recovered.`;
                if (collected.size === samples.length) {
                    statusMessage.textContent = "All readings recovered. Return to the lander!";
                }
            }
        });

        if (collected.size === samples.length && Math.hypot(sub.x - lander.x, sub.y - lander.y) < 38) {
            finish(true, "Survey complete! The ocean readings are safely aboard.");
        }
        updateReadouts();
    }

    ctx.clearRect(0, 0, width, height);
    paintOcean();
    requestAnimationFrame(tick);
}

const keyMap = {
    ArrowUp: "up", w: "up",
    ArrowDown: "down", s: "down",
    ArrowLeft: "left", a: "left",
    ArrowRight: "right", d: "right"
};
window.addEventListener("keydown", event => {
    const direction = keyMap[event.key] || keyMap[event.key.toLowerCase()];
    if (direction) {
        event.preventDefault();
        keys.add(direction);
    }
});
window.addEventListener("keyup", event => {
    const direction = keyMap[event.key] || keyMap[event.key.toLowerCase()];
    if (direction) keys.delete(direction);
});
window.addEventListener("blur", () => keys.clear());

document.querySelectorAll("[data-dir]").forEach(button => {
    const direction = button.dataset.dir;
    button.addEventListener("pointerdown", event => {
        event.preventDefault();
        keys.add(direction);
        button.setPointerCapture(event.pointerId);
    });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(type => {
        button.addEventListener(type, () => keys.delete(direction));
    });
});
document.getElementById("restart").addEventListener("click", resetMission);

resetMission();
requestAnimationFrame(tick);
