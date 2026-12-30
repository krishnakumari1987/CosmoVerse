(function () {
    "use strict";

    const passportKey = "cosmoverse.cosmicPassport.v1";
    const lessonKey = "cosmoverse.cosmicPassport.lessonBadges.v1";
    const progressionKey = "cosmoverse.progression.v1";

    const missions = [
        { id: "solar-map", title: "Chart the Solar System", href: "solar-system-map.html" },
        { id: "scale-basics", title: "Trace the scale ladder", href: "cosmic-basics.html" },
        { id: "cosmic-explorer", title: "Explore cosmic neighborhoods", href: "cosmic-explorer.html" },
        { id: "star-study", title: "Meet the stars", href: "Stars.html" },
        { id: "exoplanet-hunt", title: "Hunt for other worlds", href: "Exo-Planets.html" },
        { id: "black-hole", title: "Investigate a black hole", href: "Black Hole.html" },
        { id: "black-hole-bomb", title: "Follow the trapped wave", href: "Black Hole Bomb.html" },
        { id: "big-bang", title: "Trace cosmic beginnings", href: "Big Bang Theory.html" },
        { id: "sun-study", title: "Study our home star", href: "Solar System.html" },
        { id: "planet-survey", title: "Compare the planets", href: "Planets.html" },
        { id: "moon-explorer", title: "Explore moons", href: "Moons.html" },
        { id: "nebula-hunter", title: "Find a stellar nursery", href: "Nebula.html" },
        { id: "asteroid-tracker", title: "Track rocky leftovers", href: "Asteroids.html" },
        { id: "dwarf-worlds", title: "Meet the dwarf planets", href: "Dwarf Planet.html" },
        { id: "inflation-investigator", title: "Investigate cosmic inflation", href: "Cosmic Inflation.html" },
        { id: "antimatter-explorer", title: "Explore antimatter", href: "Antimatter.html" },
        { id: "evidence-lab", title: "Judge the cosmic evidence", href: "cosmic-evidence-lab.html" }
    ];

    const ranks = [
        { name: "Rookie Explorer", threshold: 0, icon: "🚀" },
        { name: "Orbit Cadet", threshold: 300, icon: "🛰️" },
        { name: "Cosmic Pathfinder", threshold: 750, icon: "🧭" },
        { name: "Deep Space Navigator", threshold: 1500, icon: "🌌" },
        { name: "Galaxy Surveyor", threshold: 3000, icon: "🔭" },
        { name: "Cosmic Legend", threshold: 5000, icon: "🌠" }
    ];

    function readJson(key, fallback) {
        try {
            return JSON.parse(window.localStorage.getItem(key)) || fallback;
        } catch (error) {
            console.error("Could not read progression data.", error);
            return fallback;
        }
    }

    function todayKey() {
        const date = new Date();
        return date.getFullYear() + "-" +
            String(date.getMonth() + 1).padStart(2, "0") + "-" +
            String(date.getDate()).padStart(2, "0");
    }

    function updateStreak() {
        const data = readJson(progressionKey, { lastVisit: null, streak: 0 });
        const today = todayKey();
        if (data.lastVisit === today) return data.streak;

        const previous = data.lastVisit ? new Date(data.lastVisit + "T12:00:00") : null;
        const current = new Date(today + "T12:00:00");
        const difference = previous
            ? Math.round((current - previous) / 86400000)
            : 0;

        data.streak = difference === 1 ? (data.streak || 0) + 1 : 1;
        data.lastVisit = today;
        try {
            window.localStorage.setItem(progressionKey, JSON.stringify(data));
        } catch (error) {
            console.error("Could not save progression streak.", error);
        }
        return data.streak;
    }

    const passport = readJson(passportKey, { completed: [] });
    const missionIds = new Set(Array.isArray(passport.completed) ? passport.completed : []);
    const lessonPaths = readJson(lessonKey, []);
    const lessonCount = Array.isArray(lessonPaths) ? lessonPaths.length : 0;

    const streak = updateStreak();
    const missionCount = missions.filter(function (mission) {
        return missionIds.has(mission.id);
    }).length;

    const missionXp = missionCount * 100;
    const lessonXp = lessonCount * 50;
    const streakXp = Math.min(streak * 10, 100);
    const totalXp = missionXp + lessonXp + streakXp;

    let rankIndex = 0;
    for (let index = ranks.length - 1; index >= 0; index -= 1) {
        if (totalXp >= ranks[index].threshold) {
            rankIndex = index;
            break;
        }
    }

    const currentRank = ranks[rankIndex];
    const nextRank = ranks[rankIndex + 1];
    const rankProgress = nextRank
        ? Math.min(100, Math.round((totalXp - currentRank.threshold) /
            (nextRank.threshold - currentRank.threshold) * 100))
        : 100;

    document.getElementById("rank-emblem").textContent = currentRank.icon;
    document.getElementById("rank-name").textContent = currentRank.name;
    document.getElementById("rank-progress").style.width = rankProgress + "%";
    document.getElementById("rank-copy").textContent = nextRank
        ? (nextRank.threshold - totalXp) + " XP to " + nextRank.name
        : "Maximum rank reached";
    document.getElementById("total-xp").textContent = totalXp.toLocaleString();
    document.getElementById("streak-days").textContent = streak;
    document.getElementById("mission-count").textContent = missionCount;
    document.getElementById("mission-xp").textContent = missionXp + " XP";
    document.getElementById("lesson-xp").textContent = lessonXp + " XP";
    document.getElementById("streak-xp").textContent = streakXp + " XP";

    const incompleteMission = missions.find(function (mission) {
        return !missionIds.has(mission.id);
    }) || missions[0];
    document.getElementById("challenge-title").textContent = incompleteMission.title;
    document.getElementById("challenge-description").textContent =
        missionIds.size ? "Your next unfinished mission is ready for exploration." :
            "Start with this mission and earn 100 XP when it is stamped.";
    document.getElementById("challenge-link").href = incompleteMission.href;

    const rankList = document.getElementById("rank-list");
    ranks.forEach(function (rank) {
        const item = document.createElement("article");
        item.className = "rank-item" + (totalXp >= rank.threshold ? " earned" : "");
        item.innerHTML =
            '<span aria-hidden="true">' + rank.icon + '</span>' +
            "<strong>" + rank.name + "</strong>" +
            "<small>" + rank.threshold + " XP</small>";
        rankList.appendChild(item);
    });

    document.getElementById("reset-progression").addEventListener("click", function () {
        try {
            window.localStorage.removeItem(progressionKey);
        } catch (error) {
            console.error("Could not reset progression data.", error);
        }
        window.location.reload();
    });

    window.addEventListener("storage", function (event) {
        if (event.key === passportKey || event.key === lessonKey) {
            window.location.reload();
        }
    });
})();
