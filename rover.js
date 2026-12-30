const canvas = document.getElementById("roverCanvas");
const ctx = canvas.getContext("2d");
const overlay = document.getElementById("overlay");
const startButton = document.getElementById("startButton");
const overlayKicker = document.getElementById("overlayKicker");
const overlayTitle = document.getElementById("overlayTitle");
const overlayCopy = document.getElementById("overlayCopy");
const sampleReadout = document.getElementById("sampleReadout");
const batteryReadout = document.getElementById("batteryReadout");
const batteryBar = document.getElementById("batteryBar");
const missionStatus = document.getElementById("missionStatus");
const sampleChips = [...document.querySelectorAll("[data-sample]")];
const directions = { up: false, down: false, left: false, right: false };
const keyMap = {
    ArrowUp: "up", KeyW: "up",
    ArrowDown: "down", KeyS: "down",
    ArrowLeft: "left", KeyA: "left",
    ArrowRight: "right", KeyD: "right"
};
const samples = [
    { name: "BASALT", color: "#ffc27d", x: .34, y: .32, collected: false },
    { name: "CLAY", color: "#a9e3d3", x: .58, y: .68, collected: false },
    { name: "ICE", color: "#9bdcf6", x: .82, y: .34, collected: false }
];
let width = 0;
let height = 0;
let dpr = 1;
let running = false;
let lastFrame = 0;
let battery = 100;
let rover = { x: 0, y: 0, heading: -Math.PI / 2 };
let rocks = [];
let craters = [];
let dust = [];

function landerPoint() { return { x: width * .15, y: height * .78 }; }

function resize() {
    const oldWidth = width;
    const oldHeight = height;
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (oldWidth && oldHeight && running) {
        rover.x *= width / oldWidth;
        rover.y *= height / oldHeight;
    } else if (!running) {
        const base = landerPoint();
        rover.x = base.x;
        rover.y = base.y;
    }
    rocks = Array.from({ length: 42 }, (_, index) => ({
        x: (index * 173 + 71) % Math.max(width, 1),
        y: (index * 107 + 53) % Math.max(height, 1),
        radius: 2 + (index * 11) % 8,
        shade: index % 3
    })).filter(rock => rock.y > 44 && rock.y < height - 24);
    craters = Array.from({ length: 7 }, (_, index) => ({
        x: width * (.27 + index * .105),
        y: height * (.2 + (index % 3) * .23),
        radius: 18 + index % 3 * 9
    }));
    dust = Array.from({ length: 32 }, (_, index) => ({
        x: (index * 193 + 27) % Math.max(width, 1),
        y: (index * 137 + 41) % Math.max(height, 1),
        radius: 1 + index % 2
    }));
    draw();
}

function updateHud() {
    const count = samples.filter(sample => sample.collected).length;
    sampleReadout.textContent = `${count} / ${samples.length}`;
    batteryReadout.textContent = `${Math.ceil(battery)}%`;
    batteryBar.style.width = `${battery}%`;
    batteryBar.style.background = battery < 25
        ? "linear-gradient(90deg,#ff718f,#ffad79)"
        : "linear-gradient(90deg,#ffad79,#ffe08a)";
    sampleChips.forEach((chip, index) => chip.classList.toggle("collected", samples[index].collected));
}

function resetMission() {
    samples.forEach(sample => { sample.collected = false; });
    const base = landerPoint();
    rover = { x: base.x, y: base.y, heading: -Math.PI / 2 };
    battery = 100;
    Object.keys(directions).forEach(key => { directions[key] = false; });
    missionStatus.textContent = "Collect the samples and return to the lander.";
    updateHud();
}

function startMission() {
    resetMission();
    running = true;
    lastFrame = performance.now();
    overlay.classList.add("hidden");
}

function finishMission(success, message) {
    if (!running) return;
    running = false;
    Object.keys(directions).forEach(key => { directions[key] = false; });
    overlayKicker.textContent = success ? "Expedition complete" : "Rover mission ended";
    overlayTitle.textContent = success ? "Samples secured!" : "Battery depleted.";
    overlayCopy.textContent = success
        ? `${message} Battery remaining: ${Math.ceil(battery)}%.`
        : `${message} Plan a shorter route and try again.`;
    startButton.innerHTML = success ? "Explore again <span>→</span>" : "Retry expedition <span>→</span>";
    missionStatus.textContent = message;
    overlay.classList.remove("hidden");
}

function update(dt) {
    if (!running) return;
    let dx = Number(directions.right) - Number(directions.left);
    let dy = Number(directions.down) - Number(directions.up);
    const moving = dx !== 0 || dy !== 0;

    if (moving) {
        const length = Math.hypot(dx, dy);
        dx /= length;
        dy /= length;
        rover.heading = Math.atan2(dy, dx);
        rover.x += dx * 145 * dt;
        rover.y += dy * 145 * dt;
        battery = Math.max(0, battery - 3.5 * dt);
    }

    rover.x = Math.max(22, Math.min(width - 22, rover.x));
    rover.y = Math.max(48, Math.min(height - 22, rover.y));

    samples.forEach(sample => {
        if (sample.collected) return;
        const sx = sample.x * width;
        const sy = sample.y * height;
        if (Math.hypot(rover.x - sx, rover.y - sy) < 27) {
            sample.collected = true;
            missionStatus.textContent = `${sample.name} sample collected.`;
            updateHud();
        }
    });

    const count = samples.filter(sample => sample.collected).length;
    const base = landerPoint();
    if (count === samples.length && Math.hypot(rover.x - base.x, rover.y - base.y) < 36) {
        finishMission(true, "All three samples were delivered back to the lander.");
        return;
    }
    if (battery <= 0) {
        finishMission(false, count < samples.length
            ? `The rover collected ${count} of ${samples.length} samples before losing power.`
            : "The rover collected every sample but did not make it back to the lander.");
        return;
    }
    if (moving) {
        missionStatus.textContent = count === samples.length
            ? "All samples collected. Return to the lander."
            : `${count} of ${samples.length} samples collected. Keep exploring.`;
    }
    updateHud();
}

function drawGround() {
    const ground = ctx.createLinearGradient(0, 0, width, height);
    ground.addColorStop(0, "#6f3a39");
    ground.addColorStop(.52, "#a85b47");
    ground.addColorStop(1, "#63333a");
    ctx.fillStyle = ground;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(255,218,185,.07)";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 54) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for (let y = 0; y < height; y += 54) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }

    dust.forEach((grain, index) => {
        ctx.fillStyle = index % 2 ? "rgba(255,222,193,.16)" : "rgba(45,24,29,.18)";
        ctx.beginPath();
        ctx.arc(grain.x, grain.y, grain.radius, 0, Math.PI * 2);
        ctx.fill();
    });

    craters.forEach(crater => {
        const shade = ctx.createRadialGradient(crater.x - crater.radius * .2, crater.y - crater.radius * .2, 2, crater.x, crater.y, crater.radius);
        shade.addColorStop(0, "rgba(54,29,34,.28)");
        shade.addColorStop(.78, "rgba(54,29,34,.2)");
        shade.addColorStop(1, "rgba(255,191,148,.24)");
        ctx.fillStyle = shade;
        ctx.beginPath();
        ctx.ellipse(crater.x, crater.y, crater.radius * 1.3, crater.radius * .72, -.2, 0, Math.PI * 2);
        ctx.fill();
    });

    rocks.forEach(rock => {
        ctx.fillStyle = ["#4c3033", "#81504a", "#b16b52"][rock.shade];
        ctx.beginPath();
        ctx.arc(rock.x, rock.y, rock.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,215,180,.2)";
        ctx.stroke();
    });
}

function drawLander() {
    const base = landerPoint();
    ctx.save();
    ctx.translate(base.x, base.y);
    ctx.strokeStyle = "rgba(140,229,233,.28)";
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(rover.x - base.x, rover.y - base.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "rgba(30,26,34,.75)";
    ctx.strokeStyle = "#8ce5e9";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-20, -14, 40, 28, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#8ce5e9";
    ctx.beginPath();
    ctx.arc(0, -2, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#d5e7db";
    ctx.lineWidth = 2;
    [-1, 1].forEach(side => {
        ctx.beginPath(); ctx.moveTo(side * 13, 8); ctx.lineTo(side * 21, 17); ctx.stroke();
    });
    ctx.fillStyle = "#f4e3bf";
    ctx.font = "700 9px Segoe UI, Arial";
    ctx.textAlign = "center";
    ctx.fillText("LANDER", 0, -24);
    ctx.restore();
}

function drawSamples() {
    samples.forEach(sample => {
        const x = sample.x * width;
        const y = sample.y * height;
        if (sample.collected) {
            ctx.strokeStyle = "rgba(140,229,233,.6)";
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = "#8ce5e9";
            ctx.font = "700 9px Segoe UI, Arial";
            ctx.textAlign = "center";
            ctx.fillText("SECURED", x, y + 24);
            return;
        }
        const pulse = 1 + Math.sin(performance.now() / 360 + x) * .12;
        ctx.strokeStyle = `${sample.color}99`;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(x, y, 20 * pulse, 0, Math.PI * 2); ctx.stroke();
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(.35);
        ctx.fillStyle = sample.color;
        ctx.strokeStyle = "#ffe5cb";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-9, -6); ctx.lineTo(3, -10); ctx.lineTo(10, -2);
        ctx.lineTo(6, 8); ctx.lineTo(-5, 9); ctx.lineTo(-11, 2); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#fff0df";
        ctx.font = "700 9px Segoe UI, Arial";
        ctx.textAlign = "center";
        ctx.fillText(sample.name, x, y + 31);
    });
}

function drawRover() {
    ctx.save();
    ctx.translate(rover.x, rover.y);
    ctx.rotate(rover.heading);
    ctx.strokeStyle = "#171b20";
    ctx.lineWidth = 4;
    [-1, 1].forEach(side => {
        [-1, 1].forEach(axis => {
            ctx.beginPath();
            ctx.moveTo(axis * 7, side * 8);
            ctx.lineTo(axis * 11, side * 14);
            ctx.stroke();
            ctx.fillStyle = "#20242a";
            ctx.beginPath(); ctx.arc(axis * 12, side * 14, 3.5, 0, Math.PI * 2); ctx.fill();
        });
    });
    ctx.fillStyle = "#d7c6a9";
    ctx.strokeStyle = "#fff0d6";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(-10, -9, 20, 18, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8ce5e9";
    ctx.beginPath(); ctx.arc(5, 0, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
}

function draw() {
    ctx.clearRect(0, 0, width, height);
    drawGround();
    drawLander();
    drawSamples();
    drawRover();
}

function loop(time) {
    const dt = lastFrame ? Math.min((time - lastFrame) / 1000, .04) : 0;
    lastFrame = time;
    update(dt);
    draw();
    requestAnimationFrame(loop);
}

window.addEventListener("keydown", event => {
    const direction = keyMap[event.code];
    if (direction) {
        event.preventDefault();
        directions[direction] = true;
    }
});
window.addEventListener("keyup", event => {
    const direction = keyMap[event.code];
    if (direction) directions[direction] = false;
});
window.addEventListener("blur", () => {
    Object.keys(directions).forEach(key => { directions[key] = false; });
});
document.querySelectorAll("[data-direction]").forEach(button => {
    const direction = button.dataset.direction;
    const release = event => {
        if (event) event.preventDefault();
        directions[direction] = false;
    };
    button.addEventListener("pointerdown", event => {
        event.preventDefault();
        directions[direction] = true;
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
