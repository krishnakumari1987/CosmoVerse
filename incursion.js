const canvas = document.getElementById("collision-map");
const ctx = canvas.getContext("2d");
const pulseCount = document.getElementById("pulse-count");
const riskValue = document.getElementById("risk-value");
const riskBar = document.getElementById("risk-bar");
const incursionSpeed = document.getElementById("incursion-speed");
const shieldValue = document.getElementById("shield-value");
const shieldBar = document.getElementById("shield-bar");
const signalCursor = document.getElementById("signal-cursor");
const alignmentStatus = document.getElementById("alignment-status");
const missionStatus = document.getElementById("mission-status");
const pulseButton = document.getElementById("fire-pulse");
const safeZone = document.querySelector(".safe-zone");
const width = canvas.width;
const height = canvas.height;
const pulseWindow = 0.055;
const stars = Array.from({ length: 92 }, (_, index) => ({
    x: (index * 137 + 41) % width,
    y: (index * 83 + 17) % height,
    size: index % 8 === 0 ? 2 : 1
}));

let elapsed = 0;
let collisionRisk = 0;
let shield = 100;
let successfulPulses = 0;
let signal = 0;
let alignmentCenter = 0.5;
let alignmentCycle = 0;
let pulseFlash = 0;
let ended = false;
let collisionAnimation = false;
let collisionElapsed = 0;
let collisionMessagePhase = 0;
let previousTime = performance.now();

function updateReadouts() {
    pulseCount.textContent = `${successfulPulses} / 3`;
    riskValue.textContent = `${Math.ceil(collisionRisk)}%`;
    riskBar.value = collisionRisk;
    incursionSpeed.textContent = `${collisionRisk >= 90 ? 50 : 100}%`;
    shieldValue.textContent = `${Math.ceil(shield)}%`;
    shieldBar.value = shield;
}

function currentSignal(time) {
    const sweep = (time * 0.8) % 2;
    return sweep <= 1 ? sweep : 2 - sweep;
}

function randomizeAlignment(cycle) {
    alignmentCycle = cycle;
    alignmentCenter = 0.08 + Math.random() * 0.84;
    safeZone.style.left = `${(alignmentCenter - 0.06) * 100}%`;
}

function drawEarth(x, y, radius, echo, time) {
    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = echo ? "rgba(188, 135, 255, 0.16)" : "rgba(100, 220, 255, 0.16)";
    ctx.beginPath();
    ctx.arc(0, 0, radius + 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.clip();
    const ocean = ctx.createLinearGradient(-radius, -radius, radius, radius);
    if (echo) {
        ocean.addColorStop(0, "#9579dc");
        ocean.addColorStop(0.5, "#3b7eb5");
        ocean.addColorStop(1, "#17365f");
    } else {
        ocean.addColorStop(0, "#55c5ec");
        ocean.addColorStop(0.55, "#1676ad");
        ocean.addColorStop(1, "#092e60");
    }
    ctx.fillStyle = ocean;
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);

    ctx.save();
    ctx.rotate(Math.sin(time * 0.18 + (echo ? 1 : 0)) * 0.12);
    ctx.fillStyle = echo ? "#ba9b9a" : "#6fbd79";
    ctx.beginPath();
    ctx.moveTo(-78, -55);
    ctx.lineTo(-45, -75);
    ctx.lineTo(-18, -64);
    ctx.lineTo(-24, -40);
    ctx.lineTo(-7, -21);
    ctx.lineTo(-28, -5);
    ctx.lineTo(-39, 23);
    ctx.lineTo(-63, 18);
    ctx.lineTo(-76, -5);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(5, -81);
    ctx.lineTo(39, -72);
    ctx.lineTo(66, -53);
    ctx.lineTo(58, -31);
    ctx.lineTo(73, -13);
    ctx.lineTo(61, 8);
    ctx.lineTo(38, 13);
    ctx.lineTo(27, 38);
    ctx.lineTo(3, 31);
    ctx.lineTo(-8, 8);
    ctx.lineTo(8, -9);
    ctx.lineTo(-4, -34);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-5, 60, 33, 15, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "rgba(240, 248, 255, 0.22)";
    ctx.beginPath();
    ctx.ellipse(-14, -2, radius * 0.22, radius * 0.82, -0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = echo ? "rgba(218, 183, 255, 0.9)" : "rgba(175, 241, 255, 0.92)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();
}

function drawRift(time) {
    const centerX = width / 2;
    const centerY = height / 2;
    const intensity = 0.25 + collisionRisk / 155;
    const glow = ctx.createRadialGradient(centerX, centerY, 2, centerX, centerY, 145);
    glow.addColorStop(0, `rgba(255, 135, 190, ${intensity})`);
    glow.addColorStop(1, "rgba(112, 74, 205, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 145, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(centerX, centerY - 94);
    for (let i = 0; i <= 12; i++) {
        const y = centerY - 94 + i * 16;
        const offset = (i % 2 === 0 ? -1 : 1) * (8 + 9 * Math.sin(time * 5 + i));
        ctx.lineTo(centerX + offset, y);
    }
    ctx.strokeStyle = `rgba(255, 215, 255, ${Math.min(1, intensity + 0.25)})`;
    ctx.lineWidth = 3 + collisionRisk / 45;
    ctx.shadowColor = "#e9a6ff";
    ctx.shadowBlur = 20;
    ctx.stroke();
    ctx.shadowBlur = 0;

    if (pulseFlash > 0) {
        ctx.strokeStyle = `rgba(143, 234, 255, ${pulseFlash})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, 145 + (1 - pulseFlash) * 90, 75 + (1 - pulseFlash) * 55, 0, 0, Math.PI * 2);
        ctx.stroke();
    }
}

function drawTenRings(x, y, time, targetX) {
    ctx.save();
    ctx.translate(x, y);
    const orbitRadius = 76;
    const rotation = time * 0.16;
    const circleGradient = ctx.createLinearGradient(-orbitRadius, 0, orbitRadius, 0);
    circleGradient.addColorStop(0, "#8feaff");
    circleGradient.addColorStop(0.5, "#fff0a1");
    circleGradient.addColorStop(1, "#f5a640");

    ctx.strokeStyle = circleGradient;
    ctx.lineWidth = 5;
    ctx.shadowColor = "#ffca62";
    ctx.shadowBlur = 22;
    ctx.beginPath();
    ctx.arc(0, 0, orbitRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.shadowBlur = 12;
    for (let i = 0; i < 10; i++) {
        const angle = rotation + i * Math.PI * 2 / 10;
        const ringX = Math.cos(angle) * orbitRadius;
        const ringY = Math.sin(angle) * orbitRadius;
        const facingAngle = Math.atan2(-ringY, targetX - x - ringX);
        const gradient = ctx.createLinearGradient(ringX - 10, ringY, ringX + 10, ringY);
        gradient.addColorStop(0, "#8feaff");
        gradient.addColorStop(0.48, "#fff0a1");
        gradient.addColorStop(1, "#f5a640");
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.ellipse(ringX, ringY, 12, 7, facingAngle, 0, Math.PI * 2);
        ctx.stroke();
    }

    ctx.restore();
}

function drawAurora(x, y, radius, time) {
    ctx.save();
    ctx.translate(x, y);

    const atmosphere = ctx.createRadialGradient(0, 0, radius * 0.92, 0, 0, radius * 1.3);
    atmosphere.addColorStop(0, "rgba(89, 255, 190, 0.2)");
    atmosphere.addColorStop(0.5, "rgba(69, 245, 220, 0.12)");
    atmosphere.addColorStop(1, "rgba(69, 245, 220, 0)");
    ctx.fillStyle = atmosphere;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.99, 0, Math.PI * 2);
    ctx.clip();
    ctx.globalCompositeOperation = "screen";
    for (let i = 0; i < 4; i++) {
        const bandY = -radius * 0.48 + i * radius * 0.27;
        const phase = time * 0.9 + i * 1.6;
        const gradient = ctx.createLinearGradient(-radius, bandY, radius, bandY);
        gradient.addColorStop(0, "rgba(80, 255, 190, 0.08)");
        gradient.addColorStop(0.5, i % 2 ? "rgba(111, 226, 255, 0.78)" : "rgba(105, 255, 169, 0.8)");
        gradient.addColorStop(1, "rgba(179, 125, 255, 0.08)");
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 8;
        ctx.lineCap = "round";
        ctx.shadowColor = i % 2 ? "#68e9ff" : "#62ffc0";
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.moveTo(-radius, bandY);
        ctx.bezierCurveTo(
            -radius * 0.55, bandY - Math.sin(phase) * 16,
            radius * 0.15, bandY + Math.cos(phase) * 18,
            radius, bandY - Math.sin(phase * 0.7) * 12
        );
        ctx.stroke();
    }

    ctx.restore();
}

function drawConvergenceWorld(x, y, radius, time) {
    if (radius <= 0) return;

    const glow = ctx.createRadialGradient(x, y, radius * 0.6, x, y, radius * 1.65);
    glow.addColorStop(0, "rgba(140, 217, 255, 0.35)");
    glow.addColorStop(1, "rgba(136, 105, 255, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, radius * 1.65, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(radius / 112, radius / 112);
    ctx.beginPath();
    ctx.arc(0, 0, 112, 0, Math.PI * 2);
    ctx.clip();

    const ocean = ctx.createLinearGradient(-112, -112, 112, 112);
    ocean.addColorStop(0, "#88e7ff");
    ocean.addColorStop(0.52, "#247fa8");
    ocean.addColorStop(1, "#162650");
    ctx.fillStyle = ocean;
    ctx.fillRect(-112, -112, 224, 224);

    ctx.save();
    ctx.rotate(Math.sin(time * 0.15) * 0.04);
    ctx.fillStyle = "#6dbb7a";
    ctx.beginPath();
    ctx.moveTo(-92, -54);
    ctx.lineTo(-62, -82);
    ctx.lineTo(-25, -68);
    ctx.lineTo(-17, -40);
    ctx.lineTo(-39, -18);
    ctx.lineTo(-30, 7);
    ctx.lineTo(-55, 33);
    ctx.lineTo(-84, 15);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#b5a986";
    ctx.beginPath();
    ctx.moveTo(-2, -88);
    ctx.lineTo(39, -81);
    ctx.lineTo(72, -58);
    ctx.lineTo(59, -35);
    ctx.lineTo(81, -12);
    ctx.lineTo(57, 14);
    ctx.lineTo(34, 10);
    ctx.lineTo(20, 43);
    ctx.lineTo(-4, 36);
    ctx.lineTo(-17, 7);
    ctx.lineTo(4, -14);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#7ec995";
    ctx.beginPath();
    ctx.ellipse(-5, 68, 34, 18, -0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = "rgba(237, 250, 255, 0.33)";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(-8, -3, 26, 91, -0.12, -1.5, 1.5);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = "rgba(190, 235, 255, 0.9)";
    ctx.lineWidth = Math.max(1.5, radius / 54);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(212, 178, 255, 0.78)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(x, y, radius * 1.45, radius * 0.35, -0.18, 0, Math.PI * 2);
    ctx.stroke();

    if (radius > 70) {
        for (let i = 0; i < 12; i++) {
            const angle = time * 0.65 + i * Math.PI / 6;
            const orbit = radius * (1.24 + (i % 3) * 0.12);
            const shardX = x + Math.cos(angle) * orbit;
            const shardY = y + Math.sin(angle) * orbit * 0.42;
            ctx.fillStyle = i % 2 ? "#c7a6ff" : "#92eaff";
            ctx.beginPath();
            ctx.arc(shardX, shardY, i % 3 === 0 ? 3 : 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

function drawCosmicSovereign(x, earthY, time, reveal) {
    if (reveal <= 0) return;

    const bob = Math.sin(time * 1.8) * 3;
    const figureY = earthY - 148 + bob;
    const scale = 0.45 + reveal * 0.3;

    ctx.save();
    ctx.translate(x, figureY);
    ctx.scale(scale, scale);
    ctx.globalAlpha = reveal;

    const haloRotation = time * 0.22;
    ctx.save();
    ctx.rotate(haloRotation);
    const halo = ctx.createLinearGradient(-100, -80, 100, 80);
    halo.addColorStop(0, "rgba(92, 244, 255, 0)");
    halo.addColorStop(0.48, "rgba(132, 223, 255, 0.9)");
    halo.addColorStop(1, "rgba(255, 208, 129, 0)");
    ctx.strokeStyle = halo;
    ctx.lineWidth = 2;
    ctx.shadowColor = "#7eeaff";
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.ellipse(0, -5, 78, 22, -0.12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();

    for (let i = 0; i < 7; i++) {
        const angle = time * 0.6 + i * Math.PI * 2 / 7;
        const shardX = Math.cos(angle) * 65;
        const shardY = -54 + Math.sin(angle) * 17;
        ctx.save();
        ctx.translate(shardX, shardY);
        ctx.rotate(angle * 0.35);
        const shard = ctx.createLinearGradient(-5, -12, 6, 12);
        shard.addColorStop(0, "#eafcff");
        shard.addColorStop(0.48, "#6fd9e8");
        shard.addColorStop(1, "#716bb9");
        ctx.fillStyle = shard;
        ctx.shadowColor = "#8cecff";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(0, -13);
        ctx.lineTo(5, 0);
        ctx.lineTo(0, 13);
        ctx.lineTo(-4, 1);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    const cloak = ctx.createLinearGradient(-72, 6, 72, 120);
    cloak.addColorStop(0, "#c7e7e5");
    cloak.addColorStop(0.22, "#526f83");
    cloak.addColorStop(0.58, "#1d304c");
    cloak.addColorStop(1, "#080f22");
    ctx.fillStyle = cloak;
    ctx.beginPath();
    ctx.moveTo(-27, -8);
    ctx.quadraticCurveTo(-52, -3, -63, 19);
    ctx.quadraticCurveTo(-78, 55, -64 + Math.sin(time * 1.4) * 4, 109);
    ctx.quadraticCurveTo(-36, 92, -17, 84);
    ctx.lineTo(0, 96);
    ctx.lineTo(17, 84);
    ctx.quadraticCurveTo(40, 97, 64 + Math.sin(time * 1.4 + 1) * 4, 109);
    ctx.quadraticCurveTo(78, 55, 63, 19);
    ctx.quadraticCurveTo(52, -3, 27, -8);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.globalAlpha *= 0.55;
    ctx.strokeStyle = "#9eeeff";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-53, 29);
    ctx.quadraticCurveTo(-38, 47, -46, 93);
    ctx.moveTo(53, 29);
    ctx.quadraticCurveTo(38, 47, 46, 93);
    ctx.stroke();
    ctx.restore();

    const armor = ctx.createLinearGradient(-38, -4, 36, 78);
    armor.addColorStop(0, "#d9e3dc");
    armor.addColorStop(0.18, "#657982");
    armor.addColorStop(0.46, "#28394b");
    armor.addColorStop(0.7, "#9a8051");
    armor.addColorStop(1, "#283144");
    ctx.fillStyle = armor;
    ctx.beginPath();
    ctx.moveTo(-27, -11);
    ctx.lineTo(-38, 12);
    ctx.lineTo(-29, 54);
    ctx.lineTo(-17, 72);
    ctx.lineTo(0, 77);
    ctx.lineTo(17, 72);
    ctx.lineTo(29, 54);
    ctx.lineTo(38, 12);
    ctx.lineTo(27, -11);
    ctx.closePath();
    ctx.fill();

    const shoulder = ctx.createLinearGradient(-70, 8, 70, 39);
    shoulder.addColorStop(0, "#182a40");
    shoulder.addColorStop(0.22, "#bbd1d0");
    shoulder.addColorStop(0.5, "#536777");
    shoulder.addColorStop(0.78, "#d4bc7c");
    shoulder.addColorStop(1, "#17253b");
    ctx.fillStyle = shoulder;
    ctx.beginPath();
    ctx.moveTo(-25, 0);
    ctx.lineTo(-49, 2);
    ctx.lineTo(-67, 18);
    ctx.lineTo(-54, 35);
    ctx.lineTo(-30, 27);
    ctx.moveTo(25, 0);
    ctx.lineTo(49, 2);
    ctx.lineTo(67, 18);
    ctx.lineTo(54, 35);
    ctx.lineTo(30, 27);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(241, 219, 157, 0.86)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-28, 7);
    ctx.lineTo(-51, 18);
    ctx.lineTo(-33, 20);
    ctx.moveTo(28, 7);
    ctx.lineTo(51, 18);
    ctx.lineTo(33, 20);
    ctx.stroke();

    const face = ctx.createLinearGradient(-18, -57, 18, -5);
    face.addColorStop(0, "#f1d9b8");
    face.addColorStop(0.52, "#b98d70");
    face.addColorStop(1, "#493d42");
    ctx.fillStyle = face;
    ctx.beginPath();
    ctx.moveTo(-17, -43);
    ctx.quadraticCurveTo(-15, -63, 0, -65);
    ctx.quadraticCurveTo(16, -61, 17, -42);
    ctx.lineTo(13, -17);
    ctx.lineTo(0, -8);
    ctx.lineTo(-13, -17);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#142332";
    ctx.beginPath();
    ctx.moveTo(-19, -43);
    ctx.lineTo(-16, -61);
    ctx.lineTo(-8, -68);
    ctx.lineTo(0, -60);
    ctx.lineTo(8, -68);
    ctx.lineTo(16, -61);
    ctx.lineTo(19, -43);
    ctx.lineTo(12, -48);
    ctx.lineTo(0, -44);
    ctx.lineTo(-12, -48);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#6ff4ef";
    ctx.lineWidth = 2;
    ctx.shadowColor = "#55f1ed";
    ctx.shadowBlur = 9;
    ctx.beginPath();
    ctx.moveTo(-10, -39);
    ctx.lineTo(-4, -38);
    ctx.moveTo(4, -38);
    ctx.lineTo(10, -39);
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.fillStyle = "#c9ad68";
    ctx.beginPath();
    ctx.moveTo(-4, -17);
    ctx.lineTo(0, -12);
    ctx.lineTo(4, -17);
    ctx.lineTo(0, -22);
    ctx.closePath();
    ctx.fill();

    ctx.restore();

    ctx.save();
    ctx.textAlign = "center";
    ctx.font = "800 12px Segoe UI, sans-serif";
    ctx.fillStyle = `rgba(222, 247, 255, ${reveal})`;
    ctx.shadowColor = "#7eeaff";
    ctx.shadowBlur = 14;
    ctx.fillText("THE COSMIC SOVEREIGN", x, 24);
    ctx.shadowBlur = 0;
    ctx.restore();
}

function drawCollisionSequence(time) {
    const centerX = width / 2;
    const centerY = height / 2;
    const impactDuration = 1.15;

    if (time < impactDuration) {
        const progress = time / impactDuration;
        const eased = progress * progress * (3 - 2 * progress);
        const startSeparation = 380 + successfulPulses * 18 - 100 * 1.58;
        const separation = startSeparation * (1 - eased);
        const leftX = centerX - separation / 2;
        drawEarth(leftX, centerY, 112, false, elapsed + time);
        drawEarth(centerX + separation / 2, centerY, 112, true, elapsed + time);
        drawRift(elapsed + time);
        drawAurora(leftX, centerY, 112, elapsed + time);
        drawTenRings(centerX, centerY, elapsed + time, leftX);

        if (progress > 0.68) {
            const flash = (progress - 0.68) / 0.32;
            ctx.fillStyle = `rgba(255, 236, 255, ${flash * 0.45})`;
            ctx.fillRect(0, 0, width, height);
        }
        return;
    }

    const afterImpact = time - impactDuration;
    const flash = Math.max(0, 1 - afterImpact / 0.8);
    if (flash > 0) {
        const burst = ctx.createRadialGradient(centerX, centerY, 4, centerX, centerY, 330);
        burst.addColorStop(0, `rgba(255, 250, 224, ${flash})`);
        burst.addColorStop(0.18, `rgba(176, 227, 255, ${flash * 0.72})`);
        burst.addColorStop(1, "rgba(176, 227, 255, 0)");
        ctx.fillStyle = burst;
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = `rgba(219, 239, 255, ${flash})`;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 100 + afterImpact * 210, 0, Math.PI * 2);
        ctx.stroke();
    }

    const growth = Math.min(1, afterImpact / 1.35);
    const easedGrowth = 1 - Math.pow(1 - growth, 3);
    drawConvergenceWorld(centerX, centerY, 112 * easedGrowth, elapsed + time);

    if (growth > 0.65) {
        const rulerReveal = Math.min(1, (growth - 0.65) * 3);
        drawCosmicSovereign(centerX, centerY, elapsed + time, rulerReveal);
        ctx.textAlign = "center";
        ctx.font = "800 17px Segoe UI, sans-serif";
        ctx.fillStyle = `rgba(226, 242, 255, ${rulerReveal})`;
        ctx.shadowColor = "#8feaff";
        ctx.shadowBlur = 18;
        ctx.fillText("BATTLE WORLD", centerX, centerY + 166);
        ctx.shadowBlur = 0;
        ctx.textAlign = "left";
    }
}

function drawScene(time) {
    ctx.clearRect(0, 0, width, height);
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#070a22");
    sky.addColorStop(1, "#11102d");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    stars.forEach(star => {
        ctx.fillStyle = star.size > 1 ? "rgba(221,225,255,.85)" : "rgba(221,225,255,.42)";
        ctx.fillRect(star.x, star.y, star.size, star.size);
    });

    if (collisionAnimation) {
        drawCollisionSequence(collisionElapsed);
        return;
    }

    const separation = 380 + successfulPulses * 18 - collisionRisk * 1.58;
    const earthRadius = 112;
    const leftX = width / 2 - separation / 2;
    drawEarth(leftX, height / 2, earthRadius, false, time);
    drawEarth(width / 2 + separation / 2, height / 2, earthRadius, true, time);
    drawRift(time);
    if (collisionRisk >= 90) {
        drawAurora(leftX, height / 2, earthRadius, time);
        drawTenRings(width / 2, height / 2, time, leftX);
    }

    ctx.fillStyle = "rgba(233, 235, 255, 0.7)";
    ctx.font = "bold 12px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("EARTH 616", width / 2 - separation / 2, height / 2 + earthRadius + 28);
    ctx.fillStyle = "#d7bdff";
    ctx.fillText("EARTH 828", width / 2 + separation / 2, height / 2 + earthRadius + 28);
    ctx.textAlign = "left";
}

function finish(won, message) {
    ended = true;
    missionStatus.textContent = message;
    missionStatus.className = won ? "mission-status success" : "mission-status failure";
    pulseButton.disabled = true;
}

function startCollision() {
    collisionRisk = 100;
    ended = true;
    collisionAnimation = true;
    collisionElapsed = 0;
    collisionMessagePhase = 0;
    pulseButton.disabled = true;
    missionStatus.textContent = "Impact! Earth 616 and Earth 828 are colliding.";
    missionStatus.className = "mission-status failure";
}

function firePulse() {
    if (ended) return;
    pulseFlash = 1;
    if (Math.abs(signal - alignmentCenter) <= pulseWindow) {
        successfulPulses += 1;
        collisionRisk = Math.max(0, collisionRisk - 28);
        missionStatus.textContent = `Pulse ${successfulPulses} aligned! The Earths are being pushed apart.`;
        if (successfulPulses >= 3) {
            finish(true, "Incursion stopped! Both Earths are safely separated.");
        }
    } else {
        shield = Math.max(0, shield - 25);
        collisionRisk = Math.min(100, collisionRisk + 8);
        missionStatus.textContent = "Pulse missed the alignment window. Shield charge lost—watch the moving signal.";
        if (shield <= 0) finish(false, "Containment shield depleted. The Earths are still converging.");
    }
    updateReadouts();
}

function resetMission() {
    elapsed = 0;
    collisionRisk = 0;
    shield = 100;
    successfulPulses = 0;
    signal = 0;
    pulseFlash = 0;
    ended = false;
    collisionAnimation = false;
    collisionElapsed = 0;
    collisionMessagePhase = 0;
    previousTime = performance.now();
    randomizeAlignment(0);
    pulseButton.disabled = false;
    missionStatus.textContent = "Earths are converging. Wait for the green alignment window.";
    missionStatus.className = "mission-status";
    updateReadouts();
}

function tick(now) {
    const delta = Math.min((now - previousTime) / 1000, 0.05);
    previousTime = now;
    if (collisionAnimation) {
        collisionElapsed += delta;
        if (collisionElapsed >= 1.15 && collisionMessagePhase < 1) {
            missionStatus.textContent = "The collision flash is forming a new world...";
            collisionMessagePhase = 1;
        }
        if (collisionElapsed >= 3.5 && collisionMessagePhase < 2) {
            missionStatus.textContent = "Battle World has formed. The Cosmic Sovereign now rules.";
            collisionMessagePhase = 2;
        }
    } else if (!ended) {
        elapsed += delta;
        const speedFactor = collisionRisk >= 90 ? 0.5 : 1;
        collisionRisk = Math.min(100, collisionRisk + delta * (2.1 + collisionRisk * 0.015) * speedFactor);
        if (collisionRisk >= 100) {
            startCollision();
        } else {
            const cycle = Math.floor(elapsed / 2.5);
            if (cycle !== alignmentCycle) randomizeAlignment(cycle);
        }
    }
    signal = currentSignal(elapsed);
    const aligned = Math.abs(signal - alignmentCenter) <= pulseWindow;
    signalCursor.style.left = `${signal * 100}%`;
    signalCursor.classList.toggle("on-target", aligned);
    alignmentStatus.textContent = aligned ? "GREEN WINDOW" : "Tracking signal";
    pulseFlash = Math.max(0, pulseFlash - delta * 1.8);
    updateReadouts();
    drawScene(elapsed);
    requestAnimationFrame(tick);
}

document.getElementById("fire-pulse").addEventListener("click", firePulse);
document.getElementById("restart").addEventListener("click", resetMission);
window.addEventListener("keydown", event => {
    if (event.code === "Space") {
        event.preventDefault();
        firePulse();
    }
});

resetMission();
requestAnimationFrame(tick);
