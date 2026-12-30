(() => {
    const missionIds = new Set([
        "solar-map",
        "scale-basics",
        "cosmic-explorer",
        "star-study",
        "exoplanet-hunt",
        "black-hole",
        "black-hole-bomb",
        "big-bang",
        "sun-study",
        "planet-survey",
        "moon-explorer",
        "nebula-hunter",
        "asteroid-tracker",
        "dwarf-worlds",
        "inflation-investigator",
        "antimatter-explorer",
        "evidence-lab"
    ]);
    const badgeMilestones = [
        { id: "rookie", name: "Rookie Explorer", icon: "🚀", threshold: 1 },
        { id: "cartographer", name: "Cosmic Cartographer", icon: "🗺️", threshold: 3 },
        { id: "pathfinder", name: "Galactic Pathfinder", icon: "✨", threshold: 6 },
        { id: "deep-space-scout", name: "Deep Space Scout", icon: "🔭", threshold: 10 },
        { id: "surveyor", name: "Universe Surveyor", icon: "🌠", threshold: missionIds.size }
    ];
    const missionBadges = [
        { id: "solar-map", name: "Chart the Solar System", icon: "🪐" },
        { id: "scale-basics", name: "Trace the scale ladder", icon: "📏" },
        { id: "cosmic-explorer", name: "Explore cosmic neighborhoods", icon: "🔭" },
        { id: "star-study", name: "Meet the stars", icon: "⭐" },
        { id: "exoplanet-hunt", name: "Hunt for other worlds", icon: "🪐" },
        { id: "black-hole", name: "Investigate a black hole", icon: "🕳️" },
        { id: "black-hole-bomb", name: "Follow the trapped wave", icon: "🌀" },
        { id: "big-bang", name: "Trace cosmic beginnings", icon: "🌌" },
        { id: "sun-study", name: "Study our home star", icon: "☀️" },
        { id: "planet-survey", name: "Compare the planets", icon: "🪐" },
        { id: "moon-explorer", name: "Explore moons", icon: "🌙" },
        { id: "nebula-hunter", name: "Find a stellar nursery", icon: "🌫️" },
        { id: "asteroid-tracker", name: "Track rocky leftovers", icon: "☄️" },
        { id: "dwarf-worlds", name: "Meet the dwarf planets", icon: "🔭" },
        { id: "inflation-investigator", name: "Investigate cosmic inflation", icon: "✨" },
        { id: "antimatter-explorer", name: "Explore antimatter", icon: "⚛️" },
        { id: "evidence-lab", name: "Judge the cosmic evidence", icon: "🔬" }
    ];
    const allBadges = [...badgeMilestones, ...missionBadges];
    const badgeEventKey = "cosmoverse.cosmicPassport.latestBadge.v1";
    let celebrationTimer = null;
    let activeBadge = null;
    const badgeQueue = [];

    function dismissBadgeCelebration() {
        const overlay = document.getElementById("cosmic-passport-badge-celebration");
        if (overlay) overlay.style.display = "none";
        celebrationTimer = null;
        activeBadge = null;
        if (badgeQueue.length && document.visibilityState === "visible") {
            showBadgeCelebration(badgeQueue.shift());
        }
    }

    function scheduleBadgeCelebrationDismissal(duration) {
        window.clearTimeout(celebrationTimer);
        celebrationTimer = document.visibilityState === "visible"
            ? window.setTimeout(dismissBadgeCelebration, duration)
            : null;
    }

    function showBadgeCelebration(badge) {
        if (document.visibilityState !== "visible" || activeBadge) {
            badgeQueue.push(badge);
            return;
        }
        activeBadge = badge;

        let overlay = document.getElementById("cosmic-passport-badge-celebration");
        if (!overlay) {
            overlay = document.createElement("div");
            overlay.id = "cosmic-passport-badge-celebration";
            overlay.setAttribute("role", "status");
            overlay.setAttribute("aria-live", "polite");
            overlay.setAttribute("aria-atomic", "true");
            Object.assign(overlay.style, {
                position: "fixed",
                inset: "0",
                zIndex: "3000",
                display: "none",
                pointerEvents: "none"
            });

            const symbol = document.createElement("span");
            symbol.className = "badge-celebration-symbol";
            symbol.setAttribute("role", "img");
            Object.assign(symbol.style, {
                position: "absolute",
                left: "2.5rem",
                top: "2.5rem",
                opacity: "0",
                fontSize: "clamp(3.5rem, 11vw, 6rem)",
                fontFamily: '"Segoe UI", Arial, sans-serif',
                lineHeight: "1",
                filter: "drop-shadow(-1rem -1rem 0.45rem rgba(143, 234, 255, 0.9)) drop-shadow(-1.8rem -1.8rem 0.9rem rgba(119, 117, 255, 0.5))",
                willChange: "left, top, transform, opacity"
            });

            overlay.append(symbol);
            document.body.append(overlay);

            const animationStyles = document.createElement("style");
            animationStyles.id = "cosmic-passport-badge-animation";
            animationStyles.textContent = `
                @keyframes cosmic-badge-shoot {
                    0% { left: 2.5rem; top: 2.5rem; opacity: 0; transform: translate(-50%, -50%) scale(0.2) rotate(-45deg); }
                    10% { opacity: 1; }
                    72% { left: 50%; top: 50%; opacity: 1; transform: translate(-50%, -50%) scale(1.35) rotate(0deg); }
                    82% { left: 50%; top: 50%; opacity: 1; transform: translate(-50%, -50%) scale(1); }
                    88% { left: 50%; top: 50%; opacity: 1; transform: translate(-50%, -50%) scale(1); }
                    100% { left: 50%; top: 50%; opacity: 0; transform: translate(-50%, -50%) scale(1.65); }
                }
                @keyframes cosmic-badge-appear {
                    0% { left: 50%; top: 50%; opacity: 0; transform: translate(-50%, -50%) scale(0.65); }
                    35% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
                    88% { left: 50%; top: 50%; opacity: 1; transform: translate(-50%, -50%) scale(1); }
                    100% { left: 50%; top: 50%; opacity: 0; transform: translate(-50%, -50%) scale(1.45); }
                }
            `;
            document.head.append(animationStyles);
        }

        const symbol = overlay.querySelector(".badge-celebration-symbol");
        symbol.textContent = badge.icon;
        symbol.setAttribute("aria-label", `Badge earned: ${badge.name}`);
        overlay.style.display = "block";
        const reducedMotion = window.matchMedia
            && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const duration = 5000;
        symbol.style.animation = "none";
        symbol.getBoundingClientRect();
        symbol.style.animation = reducedMotion
            ? `cosmic-badge-appear ${duration}ms ease-out forwards`
            : `cosmic-badge-shoot ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) forwards`;
        scheduleBadgeCelebrationDismissal(duration);
    }

    document.addEventListener("visibilitychange", () => {
        const overlay = document.getElementById("cosmic-passport-badge-celebration");
        if (document.visibilityState !== "visible") {
            window.clearTimeout(celebrationTimer);
            celebrationTimer = null;
            return;
        }
        if (activeBadge) {
            const badge = activeBadge;
            activeBadge = null;
            showBadgeCelebration(badge);
        } else if (badgeQueue.length) {
            showBadgeCelebration(badgeQueue.shift());
        }
    });

    window.addEventListener("storage", event => {
        if (event.key !== badgeEventKey || !event.newValue) return;

        let earnedBadges;
        try {
            earnedBadges = JSON.parse(event.newValue);
        } catch (error) {
            console.error("Could not read the Cosmic Passport badge notification.", error);
            return;
        }

        if (!earnedBadges || !Array.isArray(earnedBadges.badgeIds)) {
            console.error("The Cosmic Passport badge notification has an invalid format.");
            return;
        }

        earnedBadges.badgeIds.forEach(badgeId => {
            const badge = allBadges.find(item => item.id === badgeId);
            if (!badge) {
                console.error("The Cosmic Passport badge notification has an unknown badge ID.");
                return;
            }
            showBadgeCelebration(badge);
        });
    });

    window.addEventListener("cosmoverse:badge-earned", event => {
        if (!event.detail) return;
        if (Array.isArray(event.detail.badges)) {
            event.detail.badges.forEach(showBadgeCelebration);
            return;
        }
        if (!Array.isArray(event.detail.badgeIds)) return;
        event.detail.badgeIds.forEach(badgeId => {
            const badge = allBadges.find(item => item.id === badgeId);
            if (badge) showBadgeCelebration(badge);
        });
    });

})();
