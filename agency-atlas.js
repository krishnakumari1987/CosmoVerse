const atlasData = {
    nasa: {
        agency: "NASA",
        pageTitle: "NASA Mission Atlas",
        kicker: "Explore NASA",
        intro: "Select a mission to see its destination, milestone, and place in NASA's exploration story.",
        overview: "NASA.html",
        guide: "NASA Mission.html",
        official: "https://www.nasa.gov/",
        note: "These selected missions span human spaceflight, planetary science, observatories, and planetary defense. Route sketches are conceptual and are not to scale.",
        filters: [
            ["all", "All missions"],
            ["moon", "Moon"],
            ["mars", "Mars"],
            ["human", "Human spaceflight"],
            ["observatory", "Observatories"],
            ["deep", "Deep space"],
            ["defense", "Planetary defense"]
        ],
        missions: [
            {
                id: "apollo11", name: "Apollo 11", year: "1969", category: "moon", categoryLabel: "Moon exploration",
                destination: "Moon · Sea of Tranquility", routeType: "moon", routeLabel: "MOON", route: "M92 174 Q250 30 500 102",
                cardLabel: "First crewed lunar landing",
                summary: "Apollo 11 carried astronauts Neil Armstrong, Buzz Aldrin, and Michael Collins to the Moon and back.",
                impact: "It achieved the first crewed landing on the Moon and returned lunar samples for study on Earth.",
                milestone: "Neil Armstrong and Buzz Aldrin landed on 20 July 1969."
            },
            {
                id: "voyager", name: "Voyager 1 and 2", year: "1977", category: "deep", categoryLabel: "Deep-space exploration",
                destination: "Outer planets and interstellar space", routeType: "deep", routeLabel: "VOYAGER", route: "M92 174 Q190 12 515 76",
                cardLabel: "Outer-planet explorers",
                summary: "Twin spacecraft began a grand tour of the outer Solar System, returning close-up observations of giant planets and their moons.",
                impact: "Both spacecraft later crossed the heliopause, extending exploration beyond the Sun's bubble of solar wind.",
                milestone: "Voyager 1 launched on 5 September 1977; Voyager 2 launched on 20 August 1977."
            },
            {
                id: "hubble", name: "Hubble Space Telescope", year: "1990", category: "observatory", categoryLabel: "Space observatory",
                destination: "Low Earth orbit", routeType: "orbit", routeLabel: "HUBBLE", route: "M92 174 Q250 74 505 144",
                cardLabel: "Observatory in orbit",
                summary: "Hubble observes the universe above much of Earth's atmosphere in visible, ultraviolet, and near-infrared light.",
                impact: "Its long-running observations have supported research on stars, galaxies, exoplanets, and cosmic expansion.",
                milestone: "Launched aboard Space Shuttle Discovery on 24 April 1990."
            },
            {
                id: "iss", name: "International Space Station", year: "1998 onward", category: "human", categoryLabel: "Human spaceflight",
                destination: "Low Earth orbit", routeType: "orbit", routeLabel: "ISS", route: "M92 174 Q275 90 505 130",
                cardLabel: "International laboratory",
                summary: "The ISS is a multinational research laboratory assembled in orbit by international partners.",
                impact: "It enables long-duration human-spaceflight research and experiments in microgravity.",
                milestone: "Assembly began with the Zarya module in 1998; the first long-duration crew arrived in 2000."
            },
            {
                id: "curiosity", name: "Curiosity", year: "2012", category: "mars", categoryLabel: "Mars exploration",
                destination: "Mars · Gale Crater", routeType: "mars", routeLabel: "MARS", route: "M92 174 Q225 12 505 78",
                cardLabel: "Mars science rover",
                summary: "The rover studies rocks, soil, and the atmosphere in Gale Crater using a mobile science laboratory.",
                impact: "Its findings show that ancient Mars had environmental conditions that could have supported microbial life.",
                milestone: "Curiosity landed on Mars on 6 August 2012."
            },
            {
                id: "perseverance", name: "Perseverance", year: "2021", category: "mars", categoryLabel: "Mars exploration",
                destination: "Mars · Jezero Crater", routeType: "mars", routeLabel: "MARS", route: "M92 174 Q212 20 505 89",
                cardLabel: "Rover and sample collection",
                summary: "Perseverance investigates Jezero Crater's geology and collects carefully documented rock and soil samples.",
                impact: "The mission advances the search for signs of ancient microbial life and prepares samples for possible future return.",
                milestone: "The rover landed on 18 February 2021. Ingenuity's flight operations ended in 2024."
            },
            {
                id: "webb", name: "James Webb Space Telescope", year: "2021", category: "observatory", categoryLabel: "Space observatory",
                destination: "Sun–Earth L2 region", routeType: "deep", routeLabel: "L2", route: "M92 174 Q256 85 510 109",
                cardLabel: "Infrared space telescope",
                summary: "Webb observes primarily infrared light from near the Sun–Earth L2 region, far beyond Earth orbit.",
                impact: "It studies early galaxies, star and planet formation, and the atmospheres of some exoplanets.",
                milestone: "Launched on 25 December 2021 and began science observations in 2022."
            },
            {
                id: "dart", name: "DART", year: "2022", category: "defense", categoryLabel: "Planetary defense",
                destination: "Dimorphos · asteroid moonlet", routeType: "asteroid", routeLabel: "DIDYMOS", route: "M92 174 Q240 44 510 119",
                cardLabel: "Asteroid deflection test",
                summary: "The Double Asteroid Redirection Test deliberately impacted Dimorphos, a small moonlet orbiting asteroid Didymos.",
                impact: "Measurements confirmed that a kinetic impact can change a small body's orbit, testing one planetary-defense technique.",
                milestone: "DART struck Dimorphos on 26 September 2022."
            },
            {
                id: "artemis1", name: "Artemis I", year: "2022", category: "moon", categoryLabel: "Moon exploration",
                destination: "Lunar orbit and return to Earth", routeType: "moon", routeLabel: "ORION", route: "M92 174 Q190 38 335 68 T510 147",
                cardLabel: "Uncrewed lunar flight test",
                summary: "The uncrewed Artemis I flight tested the Space Launch System and Orion spacecraft on a journey around the Moon.",
                impact: "It tested systems and operations needed for future crewed Artemis missions; the flight itself carried no astronauts.",
                milestone: "Launched on 16 November 2022; Orion splashed down on 11 December 2022."
            }
        ]
    },
    cnsa: {
        agency: "CNSA",
        pageTitle: "CNSA Mission Atlas",
        kicker: "Explore China's civil space programme",
        intro: "Select a milestone to explore China's lunar, planetary, and space-science missions.",
        overview: "CNSA.html",
        guide: "CNSA Mission.html",
        official: "https://www.cnsa.gov.cn/english/",
        note: "CNSA coordinates civil space activities. Dong Fang Hong 1 predates CNSA's establishment in 1993; crewed Shenzhou flights and Tiangong are managed separately by CMSA. Tianwen-2 outcomes remain pending.",
        filters: [
            ["all", "All milestones"],
            ["moon", "Moon"],
            ["mars", "Mars & small bodies"],
            ["science", "Space science"],
            ["crewed", "Crewed spaceflight"]
        ],
        missions: [
            {
                id: "dfh1", name: "Dong Fang Hong 1", year: "1970", category: "science", categoryLabel: "National programme · before CNSA",
                destination: "Earth orbit", routeType: "orbit", routeLabel: "DFH-1", route: "M92 174 Q260 72 500 135",
                cardLabel: "China's first satellite",
                summary: "Dong Fang Hong 1 became China's first satellite, launched more than two decades before CNSA was established.",
                impact: "It marks an early national spaceflight milestone, but should not be attributed to CNSA as an organization.",
                milestone: "Reached Earth orbit on 24 April 1970."
            },
            {
                id: "change1", name: "Chang'e 1", year: "2007", category: "moon", categoryLabel: "Lunar exploration",
                destination: "Lunar orbit", routeType: "moon", routeLabel: "MOON", route: "M92 174 Q250 32 500 105",
                cardLabel: "First Chinese lunar orbiter",
                summary: "Chang'e 1 mapped the Moon from orbit and began a series of progressively more capable lunar missions.",
                impact: "The mission developed lunar navigation and observation capability for later landers and sample-return flights.",
                milestone: "Launched on 24 October 2007 and entered lunar orbit in November."
            },
            {
                id: "change3", name: "Chang'e 3", year: "2013", category: "moon", categoryLabel: "Lunar exploration",
                destination: "Moon · lunar surface", routeType: "moon", routeLabel: "YUTU", route: "M92 174 Q230 45 500 113",
                cardLabel: "Lander and Yutu rover",
                summary: "Chang'e 3 made China's first lunar soft landing and deployed the Yutu rover for surface exploration.",
                impact: "It restored robotic surface operations on the Moon and tested lander and rover technologies.",
                milestone: "The lander touched down on 14 December 2013."
            },
            {
                id: "change4", name: "Chang'e 4", year: "2019", category: "moon", categoryLabel: "Lunar exploration",
                destination: "Moon · far side", routeType: "moon", routeLabel: "FAR SIDE", route: "M92 174 Q225 25 500 95",
                cardLabel: "First far-side soft landing",
                summary: "Chang'e 4 landed on the lunar far side and deployed Yutu-2, with Queqiao providing a relay communications link.",
                impact: "It achieved the first soft landing on the Moon's far side, where direct radio communication with Earth is blocked by the Moon.",
                milestone: "Landed on 3 January 2019."
            },
            {
                id: "change5", name: "Chang'e 5", year: "2020", category: "moon", categoryLabel: "Lunar sample return",
                destination: "Moon · Oceanus Procellarum", routeType: "moon", routeLabel: "SAMPLES", route: "M92 174 Q245 31 500 108",
                cardLabel: "Lunar samples returned",
                summary: "Chang'e 5 used an orbiter, lander, ascent vehicle, and return capsule to collect and deliver lunar material.",
                impact: "It returned lunar samples to Earth for laboratory analysis, adding new material to the study of the Moon.",
                milestone: "The sample-return capsule landed in Inner Mongolia on 17 December 2020."
            },
            {
                id: "tianwen1", name: "Tianwen-1", year: "2020–21", category: "mars", categoryLabel: "Mars exploration",
                destination: "Mars orbit and surface", routeType: "mars", routeLabel: "ZHURONG", route: "M92 174 Q208 8 505 80",
                cardLabel: "Orbiter, lander, and rover",
                summary: "Tianwen-1 combined an orbiter, lander, and Zhurong rover in China's first Mars mission.",
                impact: "The mission established Mars orbit and surface exploration capability in one coordinated programme.",
                milestone: "Reached Mars orbit in February 2021; Zhurong landed in May 2021."
            },
            {
                id: "tiangong", name: "Tiangong Space Station", year: "2021–22", category: "crewed", categoryLabel: "Crewed programme · CMSA",
                destination: "Low Earth orbit", routeType: "orbit", routeLabel: "TIANGONG", route: "M92 174 Q265 75 500 131",
                cardLabel: "Modular orbital laboratory",
                summary: "China assembled its modular Tiangong space station in low Earth orbit for crewed missions and microgravity research.",
                impact: "Its completion created a long-term national orbital research facility; the crewed programme is managed by CMSA, not CNSA.",
                milestone: "The main T-shaped configuration was completed in 2022."
            },
            {
                id: "change6", name: "Chang'e 6", year: "2024", category: "moon", categoryLabel: "Lunar sample return",
                destination: "Moon · far-side South Pole–Aitken basin", routeType: "moon", routeLabel: "SAMPLES", route: "M92 174 Q210 30 500 100",
                cardLabel: "First far-side samples returned",
                summary: "Chang'e 6 collected material from the Moon's far side and returned it to Earth with relay support.",
                impact: "It delivered the first samples collected from the far side, enabling direct laboratory study of that region.",
                milestone: "The return capsule landed on 25 June 2024."
            },
            {
                id: "tianwen2", name: "Tianwen-2", year: "2025", category: "mars", categoryLabel: "Small-body exploration",
                destination: "Near-Earth asteroid Kamoʻoalewa", routeType: "asteroid", routeLabel: "ASTEROID", route: "M92 174 Q244 50 505 105",
                cardLabel: "Asteroid sample-return mission",
                summary: "Tianwen-2 is designed to investigate and collect samples from the near-Earth asteroid Kamoʻoalewa before continuing to comet 311P.",
                impact: "The mission extends China's robotic exploration beyond the Moon and Mars; sample-return and later exploration results are still pending.",
                milestone: "Launched in May 2025; the mission's planned science outcomes lie ahead."
            }
        ]
    },
    roscosmos: {
        agency: "Roscosmos",
        pageTitle: "Roscosmos Mission Atlas",
        kicker: "A history across eras",
        intro: "Explore spaceflight milestones while distinguishing Soviet-era achievements from modern Russian space activity.",
        overview: "Roscosmos.html",
        guide: "Roscosmos Mission.html",
        official: "https://www.roscosmos.ru/",
        note: "Events before 1991 are labeled USSR and belong to the Soviet Union, not the modern Roscosmos organization. International Space Station missions involve multiple partners; Luna-25 launched but did not land successfully.",
        filters: [
            ["all", "All milestones"],
            ["soviet", "Soviet-era · USSR"],
            ["human", "Human spaceflight"],
            ["moon", "Moon"],
            ["planetary", "Planetary science"],
            ["science", "Space science"]
        ],
        missions: [
            {
                id: "sputnik", name: "Sputnik 1", year: "1957 · USSR", category: "soviet", categoryLabel: "Soviet-era milestone",
                destination: "Earth orbit", routeType: "orbit", routeLabel: "SPUTNIK", route: "M92 174 Q270 68 500 128",
                cardLabel: "First artificial satellite",
                summary: "Sputnik 1 was the first artificial satellite to orbit Earth and transmitted radio signals from space.",
                impact: "Its launch marked the beginning of the Space Age and made satellites a central part of modern science and technology.",
                milestone: "Launched by the Soviet Union on 4 October 1957."
            },
            {
                id: "vostok1", name: "Vostok 1", year: "1961 · USSR", category: "soviet", categoryLabel: "Soviet-era milestone",
                destination: "One orbit of Earth", routeType: "human", routeLabel: "VOSTOK", route: "M92 174 Q265 70 500 121",
                cardLabel: "First human spaceflight",
                summary: "Vostok 1 carried Soviet cosmonaut Yuri Gagarin on the first human spaceflight.",
                impact: "The mission demonstrated that a person could survive launch, orbit Earth, and return from space.",
                milestone: "Gagarin launched on 12 April 1961 and completed one orbit."
            },
            {
                id: "luna9", name: "Luna 9", year: "1966 · USSR", category: "moon", categoryLabel: "Soviet-era lunar mission",
                filterTags: ["soviet"],
                destination: "Moon · Oceanus Procellarum", routeType: "moon", routeLabel: "LUNA 9", route: "M92 174 Q230 39 500 109",
                cardLabel: "First lunar soft landing",
                summary: "Luna 9 made the first successful soft landing on the Moon and transmitted images from the surface.",
                impact: "Its results provided direct evidence about the lunar surface and demonstrated robotic landing capability.",
                milestone: "Landed on 3 February 1966."
            },
            {
                id: "venera7", name: "Venera 7", year: "1970 · USSR", category: "planetary", categoryLabel: "Soviet-era planetary mission",
                filterTags: ["soviet"],
                destination: "Venus · planetary surface", routeType: "venus", routeLabel: "VENUS", route: "M92 174 Q220 19 500 91",
                cardLabel: "First surface data from another planet",
                summary: "Venera 7 reached the surface of Venus and transmitted data from there despite the planet's extreme conditions.",
                impact: "It achieved the first successful transmission from the surface of another planet.",
                milestone: "Reached Venus on 15 December 1970."
            },
            {
                id: "mir", name: "Mir Space Station", year: "1986–2001 · USSR / Russia", category: "human", categoryLabel: "Soviet / Russian orbital station",
                filterTags: ["soviet"],
                destination: "Low Earth orbit", routeType: "orbit", routeLabel: "MIR", route: "M92 174 Q268 65 500 131",
                cardLabel: "Long-duration orbital laboratory",
                summary: "Mir was a modular orbital station that hosted crews and research during the Soviet era and after the Soviet Union dissolved.",
                impact: "Its long-duration operations helped develop experience in station assembly, maintenance, and living in space.",
                milestone: "The first module launched in 1986; Mir was deorbited in 2001."
            },
            {
                id: "iss", name: "International Space Station", year: "1998 onward", category: "human", categoryLabel: "International partnership",
                destination: "Low Earth orbit", routeType: "orbit", routeLabel: "ISS", route: "M92 174 Q276 79 505 132",
                cardLabel: "Multinational station",
                summary: "Russia is one of the partners in the International Space Station, contributing a segment and long-running crew and cargo spacecraft operations.",
                impact: "The ISS enables multinational research and long-duration human-spaceflight operations in orbit.",
                milestone: "Assembly began in 1998 with the launch of the Zarya module."
            },
            {
                id: "spektrrg", name: "Spektr-RG", year: "2019", category: "science", categoryLabel: "Russian-German space science",
                destination: "Sun–Earth L2 region", routeType: "deep", routeLabel: "X-RAY", route: "M92 174 Q245 70 505 105",
                cardLabel: "X-ray sky survey",
                summary: "Spektr-RG is a Russian-German X-ray astronomy observatory designed to survey high-energy sources across the sky.",
                impact: "Its survey mission maps energetic objects such as active galaxies and clusters of galaxies.",
                milestone: "Launched on 13 July 2019."
            },
            {
                id: "luna25", name: "Luna-25", year: "2023", category: "moon", categoryLabel: "Modern Russian lunar mission",
                destination: "Moon · south polar region target", routeType: "moon", routeLabel: "LUNA-25", route: "M92 174 Q234 37 505 105",
                cardLabel: "Mission loss before landing",
                summary: "Luna-25 launched for a lunar south-polar landing attempt but lost control during an orbital manoeuvre.",
                impact: "The spacecraft crashed on the Moon before landing, so it did not achieve its surface-science objectives.",
                milestone: "The mission loss occurred in August 2023, before the planned landing."
            }
        ]
    }
};

const agencyKey = document.body.dataset.agency;
const atlas = atlasData[agencyKey];

if (!atlas) {
    throw new Error(`Unknown mission atlas agency: ${agencyKey}`);
}

document.title = `CosmoVerse | ${atlas.pageTitle}`;
document.getElementById("page-title").textContent = atlas.pageTitle;
document.getElementById("atlas-kicker").textContent = atlas.kicker;
document.getElementById("atlas-intro").textContent = atlas.intro;
document.getElementById("atlas-note").innerHTML = `<strong>Historical note:</strong> ${atlas.note}`;

document.getElementById("overview-link").href = atlas.overview;
document.getElementById("guide-source-link").href = atlas.guide;
document.getElementById("guide-link").href = atlas.guide;
document.getElementById("official-link").href = atlas.official;
document.getElementById("guide-link").textContent = `Read the full ${atlas.agency} mission guide ↗`;

const missionGrid = document.getElementById("mission-grid");
const missionFilters = document.getElementById("mission-filters");
const missionCount = document.getElementById("mission-count");
const choiceButtons = [];
const filterButtons = [];

function showMission(mission) {
    choiceButtons.forEach(({ button, item }) => {
        const selected = item.id === mission.id;
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    document.getElementById("detail-category").textContent = mission.categoryLabel;
    document.getElementById("detail-year").textContent = mission.year;
    document.getElementById("detail-name").textContent = mission.name;
    document.getElementById("detail-destination").textContent = `Destination: ${mission.destination}`;
    document.getElementById("detail-summary").textContent = mission.summary;
    document.getElementById("detail-impact").textContent = mission.impact;
    document.getElementById("detail-milestone").textContent = mission.milestone;

    const routeVisual = document.getElementById("route-visual");
    routeVisual.dataset.destination = mission.routeType;
    document.getElementById("route-line").setAttribute("d", mission.route);
    document.getElementById("route-label").textContent = mission.routeLabel;
}

function createMissionChoices() {
    atlas.missions.forEach((item, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "mission-choice";
        button.dataset.category = item.category;
        button.setAttribute("aria-pressed", "false");

        const year = document.createElement("span");
        year.className = "choice-year";
        year.textContent = item.year;

        const name = document.createElement("span");
        name.className = "choice-name";
        name.textContent = item.name;

        const destination = document.createElement("span");
        destination.className = "choice-destination";
        destination.textContent = item.cardLabel;

        button.append(year, name, destination);
        button.addEventListener("click", () => showMission(item));
        missionGrid.append(button);
        choiceButtons.push({ button, item });

        if (index === 0) showMission(item);
    });
}

function applyFilter(filter) {
    let visible = 0;
    choiceButtons.forEach(({ button, item }) => {
        const isVisible = filter === "all" || item.category === filter || (item.filterTags && item.filterTags.includes(filter));
        button.hidden = !isVisible;
        if (isVisible) visible += 1;
    });

    filterButtons.forEach(({ button, id }) => {
        const selected = id === filter;
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    missionCount.textContent = `${visible} ${visible === 1 ? "mission" : "missions"}`;
    const selected = choiceButtons.find(({ button }) => button.classList.contains("selected"));
    if (!selected || selected.button.hidden) {
        const firstVisible = choiceButtons.find(({ button }) => !button.hidden);
        if (firstVisible) showMission(firstVisible.item);
    }
}

function createFilters() {
    atlas.filters.forEach(([id, label]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-chip";
        button.textContent = label;
        button.setAttribute("aria-pressed", "false");
        button.addEventListener("click", () => applyFilter(id));
        missionFilters.append(button);
        filterButtons.push({ button, id });
    });
}

createMissionChoices();
createFilters();
applyFilter("all");
