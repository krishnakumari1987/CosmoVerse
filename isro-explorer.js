const missions = {
    aryabhata: {
        name: "Aryabhata",
        year: "1975",
        category: "Earth & navigation",
        destination: "Earth orbit",
        routeLabel: "ORBIT",
        routeType: "earth",
        route: "M92 174 Q250 40 497 122",
        summary: "India's first satellite began the country's space journey and helped build early spacecraft engineering experience.",
        impact: "A first step in developing national capability in satellite design, testing, and operations.",
        milestone: "Launched on 19 April 1975."
    },
    slv3: {
        name: "SLV-3 and Rohini",
        year: "1980",
        category: "Launch systems",
        destination: "Low Earth orbit",
        routeLabel: "ROHINI",
        routeType: "earth",
        route: "M92 174 Q230 95 505 143",
        summary: "The successful SLV-3 flight placed the Rohini satellite in orbit using an Indian-built launch vehicle.",
        impact: "It demonstrated an important step toward independent access to space from Indian launch facilities.",
        milestone: "Rohini RS-1 reached orbit on 18 July 1980."
    },
    chandrayaan1: {
        name: "Chandrayaan-1",
        year: "2008",
        category: "Moon",
        destination: "Lunar orbit",
        routeLabel: "MOON",
        routeType: "moon",
        route: "M92 174 Q244 28 505 100",
        summary: "India's first lunar mission mapped the Moon from orbit and carried instruments from international partners.",
        impact: "Observations by Chandrayaan-1 instruments, including NASA's Moon Mineralogy Mapper, helped establish evidence for water and hydroxyl on the lunar surface.",
        milestone: "Launched on 22 October 2008; lunar orbit insertion followed in November."
    },
    mom: {
        name: "Mars Orbiter Mission",
        year: "2013–14",
        category: "Mars",
        destination: "Mars orbit",
        routeLabel: "MARS",
        routeType: "mars",
        route: "M92 174 Q220 8 505 82",
        summary: "Mangalyaan combined Mars science with a major demonstration of deep-space navigation and spacecraft operations.",
        impact: "India reached Mars orbit on its first attempt, demonstrating end-to-end interplanetary mission capability.",
        milestone: "Launched on 5 November 2013 and entered Mars orbit on 24 September 2014."
    },
    astrosat: {
        name: "AstroSat",
        year: "2015",
        category: "Astronomy",
        destination: "Earth orbit · space observatory",
        routeLabel: "OBSERVATORY",
        routeType: "astronomy",
        route: "M92 174 Q280 5 520 126",
        summary: "AstroSat is India's multi-wavelength space observatory, designed to study celestial sources in several bands.",
        impact: "Coordinated observations across ultraviolet and X-ray wavelengths help astronomers study energetic objects and events.",
        milestone: "Launched on 28 September 2015."
    },
    navic: {
        name: "NavIC",
        year: "2013–18",
        category: "Earth & navigation",
        destination: "Regional navigation constellation",
        routeLabel: "NAVIC",
        routeType: "navic",
        route: "M92 174 Q230 65 500 157",
        summary: "Navigation with Indian Constellation is India's regional satellite navigation system for positioning and timing services.",
        impact: "A home-grown navigation capability supports services over India and the surrounding region.",
        milestone: "The first IRNSS satellite launched in 2013; the initial constellation was completed in 2018."
    },
    chandrayaan3: {
        name: "Chandrayaan-3",
        year: "2023",
        category: "Moon",
        destination: "Lunar surface · southern high latitudes",
        routeLabel: "LANDER",
        routeType: "moon",
        route: "M92 174 Q240 44 505 116",
        summary: "The mission's propulsion module, Vikram lander, and Pragyan rover carried out a targeted lunar landing and surface operations.",
        impact: "It achieved India's first successful soft landing on the Moon at a high southern latitude and returned in-situ measurements.",
        milestone: "Vikram landed on 23 August 2023."
    },
    aditya: {
        name: "Aditya-L1",
        year: "2023–24",
        category: "Sun",
        destination: "Halo orbit around Sun–Earth L1",
        routeLabel: "L1",
        routeType: "sun",
        route: "M92 174 Q232 135 498 111",
        summary: "India's dedicated solar observatory studies the Sun from a halo orbit around the Sun–Earth L1 region.",
        impact: "Its instruments observe solar activity, including the corona, flares, and coronal mass ejections.",
        milestone: "Launched on 2 September 2023 and entered its halo orbit in January 2024."
    },
    gaganyaan: {
        name: "Gaganyaan",
        year: "In development",
        category: "Human spaceflight",
        destination: "Crewed low Earth orbit",
        routeLabel: "CREW",
        routeType: "human",
        route: "M92 174 Q265 54 500 132",
        summary: "Gaganyaan is India's human-spaceflight programme, developing the systems needed to send an Indian crew to low Earth orbit and return them safely.",
        impact: "The programme brings together human-rated launch systems, crew and life-support systems, mission operations, and recovery capability.",
        milestone: "Uncrewed demonstrations and system tests are part of the preparation before a crewed mission."
    }
};

const choices = Array.from(document.querySelectorAll(".mission-choice"));
const filters = Array.from(document.querySelectorAll(".filter-chip"));
const missionCount = document.getElementById("mission-count");
const routeVisual = document.getElementById("route-visual");
const routeTarget = document.getElementById("route-target");
const routeLine = document.getElementById("route-line");

const detailFields = {
    category: document.getElementById("detail-category"),
    year: document.getElementById("detail-year"),
    name: document.getElementById("detail-name"),
    destination: document.getElementById("detail-destination"),
    summary: document.getElementById("detail-summary"),
    impact: document.getElementById("detail-impact"),
    milestone: document.getElementById("detail-milestone")
};

function showMission(key) {
    const mission = missions[key];
    if (!mission) return;

    choices.forEach((choice) => {
        const selected = choice.dataset.mission === key;
        choice.classList.toggle("selected", selected);
        choice.setAttribute("aria-pressed", String(selected));
    });

    detailFields.category.textContent = mission.category;
    detailFields.year.textContent = mission.year;
    detailFields.name.textContent = mission.name;
    detailFields.destination.textContent = `Destination: ${mission.destination}`;
    detailFields.summary.textContent = mission.summary;
    detailFields.impact.textContent = mission.impact;
    detailFields.milestone.textContent = mission.milestone;
    routeVisual.dataset.destination = mission.routeType;
    routeLine.setAttribute("d", mission.route);
    document.getElementById("route-label").textContent = mission.routeLabel;
}

function applyFilter(filter) {
    let visibleCount = 0;
    choices.forEach((choice) => {
        const isVisible = filter === "all" || choice.dataset.category === filter;
        choice.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
    });

    filters.forEach((button) => {
        const selected = button.dataset.filter === filter;
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    missionCount.textContent = `${visibleCount} ${visibleCount === 1 ? "mission" : "missions"}`;

    const activeChoice = document.querySelector(".mission-choice.selected");
    if (!activeChoice || activeChoice.hidden) {
        const firstVisible = choices.find((choice) => !choice.hidden);
        if (firstVisible) showMission(firstVisible.dataset.mission);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => showMission(choice.dataset.mission));
});

filters.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

showMission("aryabhata");
