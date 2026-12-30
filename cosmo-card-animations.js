(function () {
    "use strict";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const style = document.createElement("style");
    style.textContent = `
        .cosmo-card-animated {
            --cosmo-card-x: 0deg;
            --cosmo-card-y: 0deg;
            position: relative;
            isolation: isolate;
            transform: translateY(12px) perspective(900px) rotateX(var(--cosmo-card-x)) rotateY(var(--cosmo-card-y));
            opacity: 0;
            transition:
                opacity 650ms cubic-bezier(.2,.75,.25,1),
                transform 650ms cubic-bezier(.2,.75,.25,1),
                border-color 220ms ease,
                box-shadow 220ms ease;
            will-change: transform, opacity;
        }

        .cosmo-card-animated::after {
            content: "";
            position: absolute;
            inset: 0;
            z-index: -1;
            border-radius: inherit;
            background: linear-gradient(115deg, transparent 20%, rgba(153, 232, 255, .14) 48%, transparent 72%);
            opacity: 0;
            transform: translateX(-38%);
            pointer-events: none;
        }

        .cosmo-card-animated.cosmo-card-visible {
            opacity: 1;
            transform: translateY(0) perspective(900px) rotateX(var(--cosmo-card-x)) rotateY(var(--cosmo-card-y));
        }

        .cosmo-card-animated:hover,
        .cosmo-card-animated:focus-within {
            transform: translateY(-8px) perspective(900px) rotateX(var(--cosmo-card-x)) rotateY(var(--cosmo-card-y));
            border-color: rgba(143, 234, 255, .48) !important;
            box-shadow: 0 18px 38px rgba(65, 145, 210, .18), 0 0 24px rgba(143, 234, 255, .08) !important;
        }

        .cosmo-card-animated:hover::after,
        .cosmo-card-animated:focus-within::after {
            opacity: 1;
            animation: cosmo-card-shimmer 1.35s ease-out 1;
        }

        @keyframes cosmo-card-shimmer {
            from { transform: translateX(-58%); }
            to { transform: translateX(58%); }
        }

        .cosmo-card-world {
            position: absolute;
            right: 8px;
            bottom: 8px;
            width: 52px;
            height: 52px;
            border-radius: 50%;
            pointer-events: none;
            z-index: 2;
            background:
                radial-gradient(circle at 32% 24%, rgba(255, 255, 255, .72) 0 3%, transparent 4%),
                repeating-radial-gradient(ellipse at 35% 30%, transparent 0 6px, rgba(255, 196, 137, .12) 8px 10px),
                radial-gradient(circle at 32% 27%, #9fd7e8 0 8%, #5b789c 26%, #3c315d 54%, #13162d 78%);
            box-shadow:
                inset -12px -9px 16px rgba(5, 5, 18, .88),
                0 0 20px rgba(112, 168, 216, .18);
            opacity: .58;
            transform: perspective(300px) rotateY(-18deg);
            transform-origin: center;
            transition: opacity 300ms ease, transform 600ms cubic-bezier(.2,.75,.25,1);
            animation: cosmo-card-world-float 8s ease-in-out infinite;
        }

        .cosmo-card-animated {
            overflow: hidden !important;
        }

        .cosmo-card-animated:nth-child(3n) .cosmo-card-world {
            background:
                radial-gradient(circle at 30% 20%, rgba(255, 234, 203, .7) 0 3%, transparent 4%),
                repeating-linear-gradient(145deg, transparent 0 7px, rgba(255, 193, 117, .16) 9px 11px),
                radial-gradient(circle at 30% 25%, #d3af86 0 9%, #8a5a70 34%, #49304f 60%, #17162b 82%);
            box-shadow:
                inset -12px -9px 16px rgba(8, 5, 18, .9),
                0 0 20px rgba(205, 132, 153, .16);
        }

        .cosmo-card-animated:nth-child(3n + 2) .cosmo-card-world {
            background:
                radial-gradient(circle at 30% 22%, rgba(218, 250, 255, .75) 0 3%, transparent 4%),
                repeating-radial-gradient(ellipse at 55% 40%, transparent 0 6px, rgba(173, 228, 255, .14) 8px 10px),
                radial-gradient(circle at 32% 25%, #75b9d4 0 9%, #3f668e 32%, #25345d 58%, #11142d 82%);
            box-shadow:
                inset -12px -9px 16px rgba(5, 8, 25, .9),
                0 0 20px rgba(98, 183, 220, .18);
            animation-delay: -3s;
        }

        .cosmo-card-animated:hover .cosmo-card-world,
        .cosmo-card-animated:focus-within .cosmo-card-world {
            opacity: .86;
            transform: perspective(300px) translate(-7px, -8px) rotateY(22deg) rotateZ(12deg) scale(1.08);
        }

        @keyframes cosmo-card-world-float {
            0%, 100% { transform: translateY(0) perspective(300px) rotateY(-18deg) rotateZ(0deg); }
            50% { transform: translateY(-5px) perspective(300px) rotateY(12deg) rotateZ(8deg); }
        }

        @media (hover: none), (pointer: coarse) {
            .cosmo-card-animated {
                --cosmo-card-x: 0deg !important;
                --cosmo-card-y: 0deg !important;
            }
            .cosmo-card-world {
                width: 46px;
                height: 46px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .cosmo-card-world {
                animation: none;
            }
        }
    `;
    document.head.appendChild(style);

    const selector = [
        "[class*='flashcard']",
        "[class*='fact-card']",
        "[class*='facts-card']",
        ".card:not(.welcome-card):not(.journey-card)"
    ].join(",");

    const cards = Array.from(document.querySelectorAll(selector));
    cards.forEach((card, index) => {
        card.classList.add("cosmo-card-animated");
        card.style.transitionDelay = Math.min(index % 12, 8) * 45 + "ms";
        if (!card.querySelector(":scope > .cosmo-card-world")) {
            const world = document.createElement("span");
            world.className = "cosmo-card-world";
            world.setAttribute("aria-hidden", "true");
            card.appendChild(world);
        }
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("cosmo-card-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        cards.forEach(card => observer.observe(card));
    } else {
        cards.forEach(card => card.classList.add("cosmo-card-visible"));
    }

    if (window.matchMedia("(pointer: fine)").matches) {
        cards.forEach(card => {
            card.addEventListener("pointermove", event => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                card.style.setProperty("--cosmo-card-x", (-y * 5).toFixed(2) + "deg");
                card.style.setProperty("--cosmo-card-y", (x * 6).toFixed(2) + "deg");
            });

            card.addEventListener("pointerleave", () => {
                card.style.setProperty("--cosmo-card-x", "0deg");
                card.style.setProperty("--cosmo-card-y", "0deg");
            });
        });
    }
})();
