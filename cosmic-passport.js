const missions = [
    {
        id: "solar-map",
        title: "Chart the Solar System",
        category: "Planetary mapping",
        icon: "🪐",
        description: "Choose a world, inspect its facts, then zoom outward to a region beyond the planets.",
        href: "solar-system-map.html",
        link: "Open the Solar System Map"
    },
    {
        id: "scale-basics",
        title: "Trace the scale ladder",
        category: "Cosmic scales",
        icon: "📏",
        description: "Travel from the Planck scale and subatomic particles through Earth and the Solar System.",
        href: "cosmic-basics.html",
        link: "Open Cosmic Basics"
    },
    {
        id: "cosmic-explorer",
        title: "Explore cosmic neighborhoods",
        category: "Deep space",
        icon: "🔭",
        description: "Move through the scale of the cosmos and compare familiar worlds with distant structures.",
        href: "cosmic-explorer.html",
        link: "Open Cosmic Explorer"
    },
    {
        id: "star-study",
        title: "Meet the stars",
        category: "Stellar science",
        icon: "⭐",
        description: "Learn how stars form, shine, and change over the course of their lives.",
        href: "Stars.html",
        link: "Explore stars"
    },
    {
        id: "exoplanet-hunt",
        title: "Hunt for other worlds",
        category: "Exoplanets",
        icon: "🪐",
        description: "Discover planets orbiting stars beyond our Solar System and how astronomers find them.",
        href: "Exo-Planets.html",
        link: "Explore exoplanets"
    },
    {
        id: "black-hole",
        title: "Investigate a black hole",
        category: "Extreme gravity",
        icon: "🕳️",
        description: "Explore black holes, event horizons, and what observations can tell us about them.",
        href: "Black Hole.html",
        link: "Explore black holes"
    },
    {
        id: "black-hole-bomb",
        title: "Follow the trapped wave",
        category: "Theoretical physics",
        icon: "🌀",
        description: "See how superradiance and a hypothetical reflecting boundary create the black-hole-bomb thought experiment.",
        href: "Black Hole Bomb.html",
        link: "Explore the black-hole bomb"
    },
    {
        id: "big-bang",
        title: "Trace cosmic beginnings",
        category: "Cosmology",
        icon: "🌌",
        description: "Explore the evidence for the universe's expansion and its early history.",
        href: "Big Bang Theory.html",
        link: "Explore the Big Bang"
    },
    {
        id: "sun-study",
        title: "Study our home star",
        category: "The Sun",
        icon: "☀️",
        description: "Explore the Sun's structure, activity, and place at the center of our planetary system.",
        href: "Solar System.html",
        link: "Explore the Sun"
    },
    {
        id: "planet-survey",
        title: "Compare the planets",
        category: "Planetary science",
        icon: "🪐",
        description: "Survey the worlds that orbit our star and compare their different environments.",
        href: "Planets.html",
        link: "Explore the planets"
    },
    {
        id: "moon-explorer",
        title: "Explore moons",
        category: "Natural satellites",
        icon: "🌙",
        description: "Discover the varied moons that orbit planets throughout our Solar System.",
        href: "Moons.html",
        link: "Explore moons"
    },
    {
        id: "nebula-hunter",
        title: "Find a stellar nursery",
        category: "Nebulae",
        icon: "🌫️",
        description: "Explore clouds of gas and dust where stars form and the remains of stars gather.",
        href: "Nebula.html",
        link: "Explore nebulae"
    },
    {
        id: "asteroid-tracker",
        title: "Track rocky leftovers",
        category: "Asteroids",
        icon: "☄️",
        description: "Learn about small rocky bodies and what they reveal about the early Solar System.",
        href: "Asteroids.html",
        link: "Explore asteroids"
    },
    {
        id: "dwarf-worlds",
        title: "Meet the dwarf planets",
        category: "Dwarf planets",
        icon: "🔭",
        description: "Visit worlds that orbit the Sun but have not cleared their orbital neighborhoods.",
        href: "Dwarf Planet.html",
        link: "Explore dwarf planets"
    },
    {
        id: "inflation-investigator",
        title: "Investigate cosmic inflation",
        category: "Early universe",
        icon: "✨",
        description: "Examine a leading idea about the universe's earliest moments and the evidence scientists test.",
        href: "Cosmic Inflation.html",
        link: "Explore cosmic inflation"
    },
    {
        id: "antimatter-explorer",
        title: "Explore antimatter",
        category: "Particle physics",
        icon: "⚛️",
        description: "Learn how antimatter compares with ordinary matter and what happens when they meet.",
        href: "Antimatter.html",
        link: "Explore antimatter"
    },
    {
        id: "evidence-lab",
        title: "Judge the cosmic evidence",
        category: "Evidence and reasoning",
        icon: "🔬",
        description: "Separate direct observations from strong evidence, inferences, and open hypotheses.",
        href: "cosmic-evidence-lab.html",
        link: "Open the Cosmic Evidence Lab"
    }
];

const milestoneBadges = [
    { id: "rookie", name: "Rookie Explorer", icon: "🚀", threshold: 1 },
    { id: "cartographer", name: "Cosmic Cartographer", icon: "🗺️", threshold: 3 },
    { id: "pathfinder", name: "Galactic Pathfinder", icon: "✨", threshold: 6 },
    { id: "deep-space-scout", name: "Deep Space Scout", icon: "🔭", threshold: 10 },
    { id: "surveyor", name: "Universe Surveyor", icon: "🌠", threshold: missions.length }
];
const missionBadges = missions.map(mission => ({
    id: mission.id,
    name: mission.title,
    icon: mission.icon,
    missionId: mission.id
}));
const badges = [...milestoneBadges, ...missionBadges];

const storageKey = "cosmoverse.cosmicPassport.v1";
const lessonBadgeStorageKey = "cosmoverse.cosmicPassport.lessonBadges.v1";
const missionGrid = document.getElementById("mission-grid");
const badgeList = document.getElementById("badge-list");
const lessonBadgeList = document.getElementById("lesson-badge-list");
const stampCount = document.getElementById("stamp-count");
const missionTotal = document.getElementById("mission-total");
const passportProgress = document.getElementById("passport-progress");
const nextBadge = document.getElementById("next-badge");
const statusMessage = document.getElementById("status-message");
const clearButton = document.getElementById("clear-progress");
const validMissionIds = new Set(missions.map(mission => mission.id));
const lessonBadges = window.CosmoVerseLessonBadges;
const validLessonPaths = new Set(lessonBadges.map(badge => badge.path));
const completed = new Set();
const completedLessons = new Set();

function showStatus(message, isError) {
    statusMessage.textContent = message;
    statusMessage.classList.toggle("error", Boolean(isError));
}

function loadProgress() {
    let saved;
    try {
        saved = window.localStorage.getItem(storageKey);
    } catch (error) {
        console.error("Could not read the Cosmic Passport from local storage.", error);
        showStatus("This browser blocked local storage, so passport progress may not persist.", true);
    }

    if (saved) {
        let data;
        try {
            data = JSON.parse(saved);
        } catch (error) {
            console.error("The saved Cosmic Passport data is not valid JSON.", error);
            showStatus("Saved passport data could not be read. You can reset it and start a new passport.", true);
        }

        if (data && !Array.isArray(data.completed)) {
            showStatus("Saved passport data has an unexpected format. Reset it to start a new passport.", true);
        } else if (data && Array.isArray(data.completed)) {
            const savedIds = data.completed.filter(id => typeof id === "string" && validMissionIds.has(id));
            savedIds.forEach(id => completed.add(id));
            if (savedIds.length !== data.completed.length) {
                showStatus("Some unrecognized saved stamps were skipped.", true);
            }
        } else if (data === null) {
            showStatus("Saved passport data has an unexpected format. Reset it to start a new passport.", true);
        }
    }

    loadLessonBadgeProgress();
}

function loadLessonBadgeProgress() {
    let savedLessonBadges;
    try {
        savedLessonBadges = window.localStorage.getItem(lessonBadgeStorageKey);
    } catch (error) {
        console.error("Could not read lesson badges from local storage.", error);
        showStatus("Lesson badges could not be loaded from this browser.", true);
        return;
    }

    if (!savedLessonBadges) return;

    let lessonPaths;
    try {
        lessonPaths = JSON.parse(savedLessonBadges);
    } catch (error) {
        console.error("Saved lesson badge data is not valid JSON.", error);
        showStatus("Saved lesson badges could not be read.", true);
        return;
    }

    if (!Array.isArray(lessonPaths)) {
        showStatus("Saved lesson badge data has an unexpected format.", true);
        return;
    }

    lessonPaths.forEach(path => {
        if (typeof path !== "string" || !validLessonPaths.has(path)) {
            console.error("Saved lesson badge data contains an unknown lesson path.");
            return;
        }
        completedLessons.add(path);
    });
}

function renderBadges() {
    badgeList.replaceChildren();
    badges.forEach(badge => {
        const earned = badge.missionId
            ? completed.has(badge.missionId)
            : completed.size >= badge.threshold;
        const item = document.createElement("div");
        const icon = document.createElement("span");
        const name = document.createElement("span");
        const requirement = document.createElement("span");

        item.className = earned ? "badge earned" : "badge";
        icon.className = "badge-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = badge.icon;
        name.className = "badge-name";
        name.textContent = badge.name;
        requirement.className = "badge-requirement";
        requirement.textContent = earned
            ? "Unlocked"
            : badge.missionId
                ? "Complete mission"
                : `${badge.threshold} stamp${badge.threshold === 1 ? "" : "s"} needed`;
        item.append(icon, name, requirement);
        badgeList.append(item);
    });
}

function renderLessonBadges() {
    lessonBadgeList.replaceChildren();
    lessonBadges.forEach(badge => {
        const earned = completedLessons.has(badge.path);
        lessonBadgeList.append(createBadgeTile(badge.name, badge.icon, earned, "Complete lesson quiz"));
    });
}

function createBadgeTile(nameText, iconText, earned, requirementText) {
    const item = document.createElement("div");
    const icon = document.createElement("span");
    const name = document.createElement("span");
    const requirement = document.createElement("span");

    item.className = earned ? "badge earned" : "badge";
    icon.className = "badge-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = iconText;
    name.className = "badge-name";
    name.textContent = nameText;
    requirement.className = "badge-requirement";
    requirement.textContent = earned ? "Unlocked" : requirementText;
    item.append(icon, name, requirement);
    return item;
}

function renderMissions() {
    missionGrid.replaceChildren();
    missions.forEach(mission => {
        const isComplete = completed.has(mission.id);
        const card = document.createElement("article");
        const top = document.createElement("div");
        const icon = document.createElement("span");
        const category = document.createElement("span");
        const heading = document.createElement("h3");
        const description = document.createElement("p");
        const actions = document.createElement("div");
        const link = document.createElement("a");

        card.className = isComplete ? "mission-card completed" : "mission-card";
        top.className = "mission-top";
        icon.className = "mission-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = mission.icon;
        category.className = "mission-category";
        category.textContent = mission.category;
        top.append(icon, category);
        heading.textContent = mission.title;
        description.textContent = mission.description;
        actions.className = "mission-actions";
        link.className = "mission-link";
        link.href = mission.href;
        link.textContent = `${mission.link} ↗`;
        actions.append(link);
        card.append(top, heading, description, actions);
        missionGrid.append(card);
    });
}

function renderProgress() {
    const count = completed.size;
    stampCount.textContent = String(count);
    missionTotal.textContent = String(missions.length);
    passportProgress.max = missions.length;
    passportProgress.value = count;
    passportProgress.setAttribute("aria-valuetext", `${count} of ${missions.length} missions stamped`);

    const upcoming = badges.find(badge => count < badge.threshold);
    if (upcoming) {
        nextBadge.textContent = `${upcoming.threshold - count} more stamp${upcoming.threshold - count === 1 ? "" : "s"} to earn ${upcoming.name}.`;
    } else {
        nextBadge.textContent = "All missions complete — you are a Universe Surveyor!";
    }

    renderBadges();
    renderLessonBadges();
    renderMissions();
}

function resetPassport() {
    if (!window.confirm("Clear all mission stamps and badges from this browser?")) return;

    try {
        window.localStorage.removeItem(storageKey);
        window.localStorage.removeItem(lessonBadgeStorageKey);
    } catch (error) {
        console.error("Could not reset the Cosmic Passport in local storage.", error);
        showStatus("The browser could not clear the saved passport. Your progress was left unchanged.", true);
        return;
    }

    completed.clear();
    completedLessons.clear();
    renderProgress();
    showStatus("Passport reset. Your next exploration starts fresh.");
}

clearButton.addEventListener("click", resetPassport);
loadProgress();
renderProgress();

window.addEventListener("pageshow", event => {
    if (!event.persisted) return;
    loadProgress();
    renderProgress();
});

window.addEventListener("storage", event => {
    if (event.key === storageKey) {
        completed.clear();
        loadProgress();
        renderProgress();
        return;
    }

    if (event.key !== lessonBadgeStorageKey) return;
    completedLessons.clear();
    loadLessonBadgeProgress();
    renderLessonBadges();
});
