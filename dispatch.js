const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const overlay = document.getElementById("overlay");
const startButton = document.getElementById("startButton");
const overlayKicker = document.getElementById("overlayKicker");
const overlayTitle = document.getElementById("overlayTitle");
const overlayCopy = document.getElementById("overlayCopy");
const timeReadout = document.getElementById("timeReadout");
const livesReadout = document.getElementById("livesReadout");
const scoreReadout = document.getElementById("scoreReadout");
const bestReadout = document.getElementById("bestReadout");
const statusReadout = document.getElementById("statusReadout");
const selectionHint = document.getElementById("selectionHint");
const routes = [...document.querySelectorAll("[data-route]")];

const debrisTypes = [
    { type: "metal", label: "METAL", icon: "M", color: "#ffd27d" },
    { type: "satellite", label: "SATELLITE", icon: "S", color: "#a9c5ff" },
    { type: "fragment", label: "FRAGMENT", icon: "F", color: "#ff9bba" }
];
const bestKey = "spaceJunkDispatcherBest";
const keys = { Digit1: "metal", Digit2: "satellite", Digit3: "fragment" };
let width = 0;
let height = 0;
let dpr = 1;
let running = false;
let lastFrame = 0;
let spawnElapsed = 0;
let remaining = 60;
let lives = 3;
let score = 0;
let streak = 0;
let newBest = false;
let selectedId = null;
let nextId = 0;
let debris = [];
let stars = [];
let bestScore = Number(localStorage.getItem(bestKey) || 0);

function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.max(70, Math.floor(width * height / 5500)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.2 + 0.2,
        alpha: Math.random() * 0.6 + 0.18
    }));
    draw();
}

function updateHud() {
    timeReadout.textContent = `${Math.ceil(remaining)}s`;
    livesReadout.textContent = Array.from({ length: 3 }, (_, index) => index < lives ? "♥" : "♡").join(" ");
    scoreReadout.textContent = String(score);
    bestReadout.textContent = bestScore ? String(bestScore) : "—";
}

function spawnDebris() {
    if (debris.length >= 7) return;
    const type = debrisTypes[Math.floor(Math.random() * debrisTypes.length)];
    debris.push({
        id: nextId++,
        ...type,
        x: -28,
        y: height * (0.38 + Math.random() * 0.34),
        phase: Math.random() * Math.PI * 2,
        speed: 38 + Math.random() * 14 + Math.min(score / 50, 25),
        radius: 19 + Math.random() * 3,
        rotation: Math.random() * Math.PI
    });
}

function resetGame() {
    remaining = 60;
    lives = 3;
    score = 0;
    streak = 0;
    newBest = false;
    spawnElapsed = 0;
    selectedId = null;
    debris = [];
    nextId = 0;
    selectionHint.textContent = "Click an object in the orbit field to select it.";
    statusReadout.textContent = "SHIFT ACTIVE";
    routes.forEach(button => { button.disabled = false; });
    updateHud();
}

function startGame() {
    resetGame();
    running = true;
    lastFrame = performance.now();
    overlay.classList.add("hidden");
}

function endGame(reason) {
    if (!running) return;
    running = false;
    selectedId = null;
    routes.forEach(button => { button.disabled = true; });
    overlayKicker.textContent = "Cleanup shift complete";
    overlayTitle.textContent = newBest ? "New best shift!" : "Lane secured.";
    overlayCopy.textContent = `${reason} You safely dispatched ${score} points of orbital debris.`;
    startButton.innerHTML = "Dispatch another shift <span>→</span>";
    statusReadout.textContent = "SHIFT COMPLETE";
    selectionHint.textContent = "Start another shift whenever you're ready.";
    overlay.classList.remove("hidden");
}

function loseLife(message) {
    lives = Math.max(0, lives - 1);
    streak = 0;
    selectionHint.textContent = `${message} ${lives} ${lives === 1 ? "life" : "lives"} left.`;
    updateHud();
    if (lives === 0) endGame("Three objects were missed or sent to the wrong route.");
}

function dispatch(route) {
    if (!running || selectedId === null) {
        if (running) selectionHint.textContent = "Select an object in the orbit field first.";
        return;
    }
    const itemIndex = debris.findIndex(item => item.id === selectedId);
    if (itemIndex < 0) {
        selectedId = null;
        return;
    }
    const item = debris[itemIndex];
    if (item.type === route) {
        streak += 1;
        const points = 100 + Math.min(streak - 1, 10) * 25;
        score += points;
        selectionHint.textContent = `${item.label} routed correctly · +${points} points${streak > 1 ? ` · ${streak} streak` : ""}.`;
    } else {
        loseLife(`${item.label} was sent to the wrong route.`);
    }
    debris.splice(itemIndex, 1);
    selectedId = null;
    if (score > bestScore) {
        newBest = true;
        bestScore = score;
        localStorage.setItem(bestKey, String(bestScore));
    }
    updateHud();
}

function update(dt) {
    if (!running) return;
    remaining = Math.max(0, remaining - dt);
    spawnElapsed += dt;
    if (spawnElapsed >= 1.55) {
        spawnElapsed = 0;
        spawnDebris();
    }

    debris.forEach(item => {
        item.x += item.speed * dt;
        item.y += Math.sin(performance.now() / 750 + item.phase) * 9 * dt;
        item.rotation += dt * 0.45;
    });

    const missed = debris.findIndex(item => item.x - item.radius > width);
    if (missed >= 0) {
        debris.splice(missed, 1);
        if (selectedId !== null && !debris.some(item => item.id === selectedId)) selectedId = null;
        loseLife("A debris object escaped the cleanup sector.");
    }
    if (remaining === 0 && running) {
        endGame("The cleanup window has ended.");
        return;
    }
    updateHud();
}

function drawEarth() {
    const x = width * 0.52;
    const y = height * 0.52;
    const radius = Math.min(height * 0.24, width * 0.17, 112);
    const glow = ctx.createRadialGradient(x, y, radius * 0.8, x, y, radius * 2.4);
    glow.addColorStop(0, "rgba(54, 158, 177, .2)");
    glow.addColorStop(1, "rgba(13, 61, 93, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, radius * 2.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.clip();
    const ocean = ctx.createLinearGradient(x - radius, y - radius, x + radius, y + radius);
    ocean.addColorStop(0, "#183d68");
    ocean.addColorStop(1, "#07182f");
    ctx.fillStyle = ocean;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    ctx.fillStyle = "rgba(110, 190, 149, .58)";
    ctx.beginPath();
    ctx.ellipse(x - radius * .28, y - radius * .12, radius * .29, radius * .16, -.55, 0, Math.PI * 2);
    ctx.ellipse(x + radius * .25, y + radius * .32, radius * .2, radius * .11, .38, 0, Math.PI * 2);
    ctx.ellipse(x + radius * .42, y - radius * .4, radius * .13, radius * .08, .1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = "rgba(115, 232, 220, .24)";
    ctx.lineWidth = 1;
    [1.32, 1.68, 2.08].forEach(scale => {
        ctx.beginPath();
        ctx.ellipse(x, y, radius * scale, radius * scale * .58, -.12, 0, Math.PI * 2);
        ctx.stroke();
    });
}

function drawDebris(item) {
    const selected = item.id === selectedId;
    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.rotate(item.rotation);
    ctx.shadowColor = item.color;
    ctx.shadowBlur = selected ? 22 : 10;
    ctx.fillStyle = "rgba(12, 20, 34, .94)";
    ctx.strokeStyle = selected ? "#f5fff9" : item.color;
    ctx.lineWidth = selected ? 2.5 : 1.5;
    ctx.beginPath();
    if (item.type === "metal") {
        ctx.rect(-item.radius * .72, -item.radius * .72, item.radius * 1.44, item.radius * 1.44);
    } else if (item.type === "satellite") {
        ctx.moveTo(0, -item.radius);
        ctx.lineTo(item.radius * .78, 0);
        ctx.lineTo(0, item.radius);
        ctx.lineTo(-item.radius * .78, 0);
        ctx.closePath();
    } else {
        ctx.moveTo(-item.radius * .82, -item.radius * .4);
        ctx.lineTo(item.radius * .15, -item.radius);
        ctx.lineTo(item.radius, -item.radius * .25);
        ctx.lineTo(item.radius * .56, item.radius * .76);
        ctx.lineTo(-item.radius * .2, item.radius * .56);
        ctx.closePath();
    }
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.rotate(-item.rotation);
    ctx.fillStyle = item.color;
    ctx.font = "800 11px Segoe UI, Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(item.icon, 0, 0);
    ctx.fillStyle = "#dce6f6";
    ctx.font = "700 9px Segoe UI, Arial";
    ctx.fillText(item.label, 0, item.radius + 12);
    ctx.restore();
}

function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#060b16";
    ctx.fillRect(0, 0, width, height);
    stars.forEach(star => {
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = "#e0e9fa";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;
    drawEarth();

    ctx.save();
    ctx.setLineDash([5, 8]);
    ctx.strokeStyle = "rgba(197, 242, 139, .2)";
    ctx.beginPath();
    ctx.moveTo(0, height * .78);
    ctx.lineTo(width, height * .78);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "rgba(197, 242, 139, .55)";
    ctx.font = "700 9px Consolas, monospace";
    ctx.fillText("CLEANUP CORRIDOR", 18, height * .78 - 9);
    debris.forEach(drawDebris);
}

function loop(time) {
    const dt = lastFrame ? Math.min((time - lastFrame) / 1000, 0.04) : 0;
    lastFrame = time;
    update(dt);
    draw();
    requestAnimationFrame(loop);
}

canvas.addEventListener("pointerdown", event => {
    if (!running) return;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const found = [...debris].reverse().find(item => Math.hypot(item.x - x, item.y - y) <= item.radius + 12);
    if (found) {
        selectedId = found.id;
        selectionHint.textContent = `${found.label} selected. Choose its matching dispatch route.`;
    } else {
        selectedId = null;
        selectionHint.textContent = "No object selected. Click directly on a debris object.";
    }
});

routes.forEach(button => {
    button.addEventListener("click", () => dispatch(button.dataset.route));
});

window.addEventListener("keydown", event => {
    if (event.code === "Enter" && !running && !overlay.classList.contains("hidden")) {
        startGame();
        return;
    }
    const route = keys[event.code];
    if (route) {
        event.preventDefault();
        dispatch(route);
    }
});
startButton.addEventListener("click", startGame);
window.addEventListener("resize", resize);
bestReadout.textContent = bestScore ? String(bestScore) : "—";
routes.forEach(button => { button.disabled = true; });
resize();
requestAnimationFrame(loop);
