(function () {
    "use strict";

    if (!window.matchMedia("(pointer: fine)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText =
        "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;" +
        "z-index:2147483646;mix-blend-mode:screen";
    document.body.appendChild(canvas);

    const context = canvas.getContext("2d");
    const particles = [];
    const trail = [];
    let width = window.innerWidth;
    let height = window.innerHeight;
    let pointerX = width * 0.5;
    let pointerY = height * 0.5;
    let active = false;
    let lastTime = performance.now();

    function resize() {
        const scale = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        context.setTransform(scale, 0, 0, scale, 0, 0);
    }

    function spawnParticle(x, y, speedX, speedY) {
        if (particles.length > 24) return;
        particles.push({
            x,
            y,
            vx: speedX * 0.18 + (Math.random() - 0.5) * 0.7,
            vy: speedY * 0.18 + (Math.random() - 0.5) * 0.7,
            life: 1,
            size: 0.7 + Math.random() * 1.2,
            hue: Math.random() > 0.45 ? 188 : 286
        });
    }

    function addTrailPoint(x, y) {
        trail.unshift({ x, y, life: 1 });
        if (trail.length > 12) trail.pop();

        const previous = trail[1];
        if (previous) {
            spawnParticle(
                x,
                y,
                x - previous.x,
                y - previous.y
            );
        }
    }

    function drawDagger(x, y, angle, alpha) {
        context.save();
        context.translate(x, y);
        context.rotate(angle);
        context.globalAlpha = alpha;
        context.lineJoin = "round";
        context.shadowBlur = 5 * alpha;
        context.shadowColor = "rgba(120, 222, 255, .55)";

        context.beginPath();
        context.moveTo(8, 0);
        context.quadraticCurveTo(2, -7, -18, -5);
        context.quadraticCurveTo(-9, 0, -18, 5);
        context.quadraticCurveTo(2, 7, 8, 0);
        context.closePath();
        context.fillStyle = "rgba(203, 247, 255, " + (0.22 * alpha) + ")";
        context.fill();

        context.beginPath();
        context.moveTo(10, 0);
        context.lineTo(-17, 0);
        context.strokeStyle = "rgba(153, 231, 255, " + (alpha * 0.6) + ")";
        context.lineWidth = 1.1;
        context.stroke();

        context.beginPath();
        context.moveTo(-2, -10);
        context.lineTo(3, 0);
        context.lineTo(-2, 10);
        context.strokeStyle = "rgba(210, 159, 255, " + (0.55 * alpha) + ")";
        context.lineWidth = 1;
        context.stroke();

        context.restore();
    }

    function draw(time) {
        const elapsed = Math.min((time - lastTime) / 16.67, 3);
        lastTime = time;
        context.clearRect(0, 0, width, height);

        if (active && (pointerX !== trail[0]?.x || pointerY !== trail[0]?.y)) {
            addTrailPoint(pointerX, pointerY);
        }

        if (trail.length > 1) {
            context.save();
            context.lineCap = "round";
            context.lineJoin = "round";

            for (let index = 1; index < trail.length; index++) {
                const point = trail[index];
                const previous = trail[index - 1];
                const fade = 1 - index / trail.length;
                const color = index % 3 === 0 ? "210, 130, 255" : "118, 224, 255";

                context.beginPath();
                context.moveTo(previous.x, previous.y);
                context.quadraticCurveTo(
                    point.x,
                    point.y,
                    (previous.x + point.x) * 0.5,
                    (previous.y + point.y) * 0.5
                );
                context.strokeStyle = "rgba(" + color + ", " + (fade * 0.38) + ")";
                context.lineWidth = 0.7 + fade * 3.5;
                context.shadowBlur = 5 * fade;
                context.shadowColor = "rgba(" + color + ", .9)";
                context.stroke();
            }
            context.restore();
        }

        for (let index = particles.length - 1; index >= 0; index--) {
            const particle = particles[index];
            particle.x += particle.vx * elapsed;
            particle.y += particle.vy * elapsed;
            particle.vx *= 0.96;
            particle.vy *= 0.96;
            particle.life -= 0.075 * elapsed;

            if (particle.life <= 0) {
                particles.splice(index, 1);
                continue;
            }

            context.beginPath();
            context.arc(particle.x, particle.y, particle.size * particle.life, 0, Math.PI * 2);
            context.fillStyle =
                "hsla(" + particle.hue + ", 100%, 78%, " + particle.life + ")";
            context.shadowBlur = 10;
            context.shadowColor = "hsla(" + particle.hue + ", 100%, 70%, .45)";
            context.fill();
        }

        for (const point of trail) {
        }
        for (let index = trail.length - 1; index >= 0; index--) {
            if (trail[index].life <= 0) trail.splice(index, 1);
        }

        if (active && trail.length) {
            const tip = trail[0];
            const next = trail[1] || tip;
            const angle = Math.atan2(tip.y - next.y, tip.x - next.x);
            drawDagger(tip.x, tip.y, angle, 0.55);
        }

        requestAnimationFrame(draw);
    }

    window.addEventListener("pointermove", function (event) {
        if (event.pointerType && event.pointerType !== "mouse") return;
        pointerX = event.clientX;
        pointerY = event.clientY;
        active = true;
    }, { passive: true });

    document.documentElement.addEventListener("mouseleave", function () {
        active = false;
    });

    window.addEventListener("blur", function () {
        active = false;
    });

    window.addEventListener("resize", resize);
    resize();
    requestAnimationFrame(draw);
})();
