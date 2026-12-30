const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const levelEl = document.getElementById("level");
const livesEl = document.getElementById("lives");
const overlay = document.getElementById("startOverlay");
const startButton = document.getElementById("startButton");
const overlayEyebrow = document.getElementById("overlayEyebrow");
const overlayTitle = document.getElementById("overlayTitle");
const overlayCopy = document.getElementById("overlayCopy");

const keys = { left: false, right: false, up: false, down: false, fire: false };
let width = 0;
let height = 0;
let running = false;
let lastTime = 0;
let score = 0;
let level = 1;
let lives = 3;
let spawnTimer = 0;
let fireTimer = 0;
let invulnerable = 0;
let shake = 0;
let stars = [];
let particles = [];
let bullets = [];
let asteroids = [];
let best = Number(localStorage.getItem("asteroidDriftBest") || 0);

const ship = { x: 0, y: 0, angle: -Math.PI / 2, vx: 0, vy: 0, radius: 15 };

function formatNumber(value, length = 6) {
    return String(value).padStart(length, "0");
}

function resize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    stars = Array.from({ length: Math.max(55, Math.floor(width * height / 8500)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.2,
        alpha: Math.random() * 0.6 + 0.2
    }));
    if (!running) {
        ship.x = width / 2;
        ship.y = height / 2;
    }
}

function resetGame() {
    score = 0;
    level = 1;
    lives = 3;
    asteroids = [];
    bullets = [];
    particles = [];
    spawnTimer = 0;
    fireTimer = 0;
    invulnerable = 2;
    ship.x = width / 2;
    ship.y = height / 2;
    ship.vx = 0;
    ship.vy = 0;
    ship.angle = -Math.PI / 2;
    updateHud();
}

function startGame() {
    resetGame();
    running = true;
    overlay.classList.add("hidden");
    lastTime = performance.now();
}

function endGame() {
    running = false;
    best = Math.max(best, score);
    localStorage.setItem("asteroidDriftBest", String(best));
    updateHud();
    overlayEyebrow.textContent = "Mission complete";
    overlayTitle.textContent = "Hull breached";
    overlayCopy.textContent = `Final score ${formatNumber(score)} · Reach for a better run.`;
    startButton.innerHTML = "Retry mission <span>→</span>";
    overlay.classList.remove("hidden");
}

function updateHud() {
    scoreEl.textContent = formatNumber(score);
    bestEl.textContent = formatNumber(Math.max(best, score));
    levelEl.textContent = formatNumber(level, 2);
    [...livesEl.children].forEach((icon, index) => icon.classList.toggle("lost", index >= lives));
}

function spawnAsteroid() {
    const edge = Math.floor(Math.random() * 4);
    let x, y;
    if (edge === 0) { x = -40; y = Math.random() * height; }
    if (edge === 1) { x = width + 40; y = Math.random() * height; }
    if (edge === 2) { x = Math.random() * width; y = -40; }
    if (edge === 3) { x = Math.random() * width; y = height + 40; }
    const angleToShip = Math.atan2(ship.y - y, ship.x - x);
    const speed = 38 + level * 7 + Math.random() * 28;
    const radius = 18 + Math.random() * 24;
    const points = Array.from({ length: 9 }, (_, i) => {
        const angle = i / 9 * Math.PI * 2;
        return { angle, length: radius * (0.72 + Math.random() * 0.38) };
    });
    asteroids.push({
        x, y, vx: Math.cos(angleToShip) * speed, vy: Math.sin(angleToShip) * speed,
        radius, points, rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.7
    });
}

function shoot() {
    if (fireTimer > 0) return;
    const speed = 480;
    bullets.push({
        x: ship.x + Math.cos(ship.angle) * 20,
        y: ship.y + Math.sin(ship.angle) * 20,
        vx: ship.vx + Math.cos(ship.angle) * speed,
        vy: ship.vy + Math.sin(ship.angle) * speed,
        life: 1.2
    });
    fireTimer = 0.16;
}

function burst(x, y, color = "#8fe9ef", count = 12) {
    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 40 + Math.random() * 150;
        particles.push({
            x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
            life: 0.35 + Math.random() * 0.5, maxLife: 0.85, color
        });
    }
}

function wrap(object) {
    const margin = 55;
    if (object.x < -margin) object.x = width + margin;
    if (object.x > width + margin) object.x = -margin;
    if (object.y < -margin) object.y = height + margin;
    if (object.y > height + margin) object.y = -margin;
}

function distance(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
}

function update(dt) {
    if (!running) return;
    invulnerable = Math.max(0, invulnerable - dt);
    fireTimer = Math.max(0, fireTimer - dt);
    shake = Math.max(0, shake - dt * 18);

    if (keys.left) ship.angle -= 3.4 * dt;
    if (keys.right) ship.angle += 3.4 * dt;
    if (keys.up) {
        ship.vx += Math.cos(ship.angle) * 240 * dt;
        ship.vy += Math.sin(ship.angle) * 240 * dt;
        if (Math.random() < 0.7) {
            particles.push({
                x: ship.x - Math.cos(ship.angle) * 15,
                y: ship.y - Math.sin(ship.angle) * 15,
                vx: -Math.cos(ship.angle) * (80 + Math.random() * 60) + ship.vx * 0.2,
                vy: -Math.sin(ship.angle) * (80 + Math.random() * 60) + ship.vy * 0.2,
                life: 0.25, maxLife: 0.25, color: "#9d93ff"
            });
        }
    }
    if (keys.down) {
        ship.vx *= 0.985;
        ship.vy *= 0.985;
    }
    if (keys.fire) shoot();

    ship.vx *= Math.pow(0.992, dt * 60);
    ship.vy *= Math.pow(0.992, dt * 60);
    ship.x += ship.vx * dt;
    ship.y += ship.vy * dt;
    wrap(ship);

    spawnTimer -= dt;
    if (spawnTimer <= 0) {
        spawnAsteroid();
        const interval = Math.max(0.38, 1.22 - level * 0.07);
        spawnTimer = interval;
    }

    bullets.forEach(bullet => {
        bullet.x += bullet.vx * dt;
        bullet.y += bullet.vy * dt;
        bullet.life -= dt;
    });
    bullets = bullets.filter(bullet => bullet.life > 0 && bullet.x > -50 && bullet.x < width + 50 && bullet.y > -50 && bullet.y < height + 50);

    asteroids.forEach(asteroid => {
        asteroid.x += asteroid.vx * dt;
        asteroid.y += asteroid.vy * dt;
        asteroid.rotation += asteroid.spin * dt;
        wrap(asteroid);
    });

    for (let i = asteroids.length - 1; i >= 0; i--) {
        const asteroid = asteroids[i];
        for (let j = bullets.length - 1; j >= 0; j--) {
            if (distance(asteroid, bullets[j]) < asteroid.radius) {
                asteroids.splice(i, 1);
                bullets.splice(j, 1);
                score += 100 + level * 10;
                burst(asteroid.x, asteroid.y, "#b4aaff", 14);
                shake = 3;
                updateHud();
                break;
            }
        }
    }

    for (let i = asteroids.length - 1; i >= 0; i--) {
        const asteroid = asteroids[i];
        if (invulnerable <= 0 && distance(ship, asteroid) < ship.radius + asteroid.radius * 0.72) {
            asteroids.splice(i, 1);
            lives--;
            invulnerable = 2;
            shake = 9;
            burst(ship.x, ship.y, "#70e6ef", 24);
            updateHud();
            if (lives <= 0) endGame();
            break;
        }
    }

    const nextLevel = Math.floor(score / 1500) + 1;
    if (nextLevel !== level) {
        level = nextLevel;
        updateHud();
    }

    particles.forEach(particle => {
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        particle.vx *= 0.98;
        particle.vy *= 0.98;
        particle.life -= dt;
    });
    particles = particles.filter(particle => particle.life > 0);
}

function drawShip() {
    if (invulnerable > 0 && Math.floor(invulnerable * 10) % 2 === 0) return;
    ctx.save();
    ctx.translate(ship.x, ship.y);
    ctx.rotate(ship.angle);
    ctx.beginPath();
    ctx.moveTo(20, 0);
    ctx.lineTo(-13, -11);
    ctx.lineTo(-8, 0);
    ctx.lineTo(-13, 11);
    ctx.closePath();
    ctx.fillStyle = "rgba(112, 230, 239, 0.12)";
    ctx.strokeStyle = "#a8f3f5";
    ctx.lineWidth = 1.6;
    ctx.shadowColor = "#70e6ef";
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-8, -5);
    ctx.lineTo(-4, 0);
    ctx.lineTo(-8, 5);
    ctx.strokeStyle = "#9d93ff";
    ctx.stroke();
    ctx.restore();
}

function draw() {
    ctx.save();
    if (shake > 0) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    ctx.clearRect(-20, -20, width + 40, height + 40);
    ctx.fillStyle = "#070712";
    ctx.fillRect(-20, -20, width + 40, height + 40);

    stars.forEach(star => {
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = "#dfe5ff";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;

    ctx.strokeStyle = "rgba(137, 145, 190, 0.06)";
    ctx.lineWidth = 1;
    const grid = 80;
    for (let x = 0; x < width; x += grid) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for (let y = 0; y < height; y += grid) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }

    bullets.forEach(bullet => {
        ctx.strokeStyle = "#bffcff";
        ctx.lineWidth = 2;
        ctx.shadowColor = "#70e6ef";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(bullet.x, bullet.y);
        ctx.lineTo(bullet.x - bullet.vx * 0.018, bullet.y - bullet.vy * 0.018);
        ctx.stroke();
        ctx.shadowBlur = 0;
    });

    asteroids.forEach(asteroid => {
        ctx.save();
        ctx.translate(asteroid.x, asteroid.y);
        ctx.rotate(asteroid.rotation);
        ctx.beginPath();
        asteroid.points.forEach((point, i) => {
            const x = Math.cos(point.angle) * point.length;
            const y = Math.sin(point.angle) * point.length;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fillStyle = "#14162a";
        ctx.strokeStyle = "#777c9c";
        ctx.lineWidth = 1.5;
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    });

    particles.forEach(particle => {
        ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;

    drawShip();
    ctx.restore();
}

function loop(time) {
    const dt = Math.min((time - lastTime) / 1000, 0.033);
    lastTime = time;
    update(dt);
    draw();
    requestAnimationFrame(loop);
}

const keyMap = {
    ArrowLeft: "left", KeyA: "left",
    ArrowRight: "right", KeyD: "right",
    ArrowUp: "up", KeyW: "up",
    ArrowDown: "down", KeyS: "down",
    Space: "fire"
};

window.addEventListener("keydown", event => {
    const key = keyMap[event.code];
    if (key) {
        keys[key] = true;
        event.preventDefault();
    }
    if (event.code === "Enter" && !running) startGame();
});
window.addEventListener("keyup", event => {
    const key = keyMap[event.code];
    if (key) keys[key] = false;
});

document.querySelectorAll("[data-key]").forEach(button => {
    const key = button.dataset.key;
    const press = event => { event.preventDefault(); keys[key] = true; };
    const release = event => { event.preventDefault(); keys[key] = false; };
    button.addEventListener("pointerdown", press);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("pointerleave", release);
});

startButton.addEventListener("click", startGame);
window.addEventListener("resize", resize);
resize();
bestEl.textContent = formatNumber(best);
updateHud();
requestAnimationFrame(loop);
