const worlds = [
    {
        id: "mercury", name: "Mercury", group: "terrestrial", groupLabel: "Terrestrial planet", orbitSize: 17, periodSeconds: 8, phase: 310,
        surface: "radial-gradient(circle at 32% 28%, #eee1cb, #8b8492 56%, #34384b)", glow: "rgba(201, 190, 178, 0.8)", size: 10,
        distance: "57.9 million km", diameter: "4,879 km", year: "88 Earth days",
        summary: "The smallest planet and the closest to the Sun, Mercury completes its orbit in less than three Earth months.",
        highlight: "Mercury has a large iron-rich core and almost no atmosphere to retain heat."
    },
    {
        id: "venus", name: "Venus", group: "terrestrial", groupLabel: "Terrestrial planet", orbitSize: 27, periodSeconds: 11, phase: 35,
        surface: "radial-gradient(circle at 33% 28%, #fff0c1, #d79a58 55%, #76494d)", glow: "rgba(255, 193, 111, 0.8)", size: 13,
        distance: "108.2 million km", diameter: "12,104 km", year: "225 Earth days",
        summary: "Venus is similar in size to Earth but has a dense carbon-dioxide atmosphere and an extremely hot surface.",
        highlight: "Its thick atmosphere traps heat in a runaway greenhouse effect."
    },
    {
        id: "earth", name: "Earth", group: "terrestrial", groupLabel: "Terrestrial planet", orbitSize: 37, periodSeconds: 14, phase: 165,
        surface: "radial-gradient(circle at 32% 28%, #c5f8ff, #2798c9 46%, #16436f 75%)", glow: "rgba(77, 194, 255, 0.9)", size: 15,
        distance: "149.6 million km", diameter: "12,742 km", year: "365.25 days",
        summary: "Earth is the only world currently known to support life. Its liquid-water oceans cover most of its surface.",
        highlight: "Earth's natural satellite, the Moon, helps stabilize the planet's axial tilt."
    },
    {
        id: "mars", name: "Mars", group: "terrestrial", groupLabel: "Terrestrial planet", orbitSize: 46, periodSeconds: 18, phase: 245,
        surface: "radial-gradient(circle at 32% 28%, #ffd1a3, #ca573b 55%, #672c3d)", glow: "rgba(255, 120, 81, 0.8)", size: 12,
        distance: "227.9 million km", diameter: "6,779 km", year: "687 Earth days",
        summary: "Mars is a cold desert world with a thin atmosphere, ancient river features, volcanoes, and polar ice.",
        highlight: "Robotic missions study whether Mars once had environments suitable for microbial life."
    },
    {
        id: "jupiter", name: "Jupiter", group: "giant", groupLabel: "Gas giant", orbitSize: 59, periodSeconds: 25, phase: 75,
        surface: "radial-gradient(circle at 30% 27%, #ffe5be, #c9875d 38%, #e7c7a2 53%, #75545a 78%)", glow: "rgba(230, 177, 127, 0.8)", size: 20,
        distance: "778.6 million km", diameter: "139,820 km", year: "11.86 Earth years",
        summary: "Jupiter is the largest planet, a gas giant with powerful storms and a family of diverse moons.",
        highlight: "The Great Red Spot is a vast storm that has been observed for centuries."
    },
    {
        id: "saturn", name: "Saturn", group: "giant", groupLabel: "Gas giant", orbitSize: 70, periodSeconds: 31, phase: 205,
        surface: "radial-gradient(circle at 30% 27%, #fff1bd, #d8b576 55%, #79634e)", glow: "rgba(255, 224, 158, 0.8)", size: 18,
        distance: "1.43 billion km", diameter: "116,460 km", year: "29.45 Earth years",
        summary: "Saturn is a gas giant best known for its broad, bright ring system, made mostly of icy fragments.",
        highlight: "Saturn's average density is lower than water's, although it has no solid ocean to float in."
    },
    {
        id: "uranus", name: "Uranus", group: "giant", groupLabel: "Ice giant", orbitSize: 81, periodSeconds: 39, phase: 125,
        surface: "radial-gradient(circle at 32% 28%, #dcffff, #7dced7 58%, #41788b)", glow: "rgba(136, 239, 244, 0.8)", size: 16,
        distance: "2.87 billion km", diameter: "50,724 km", year: "84 Earth years",
        summary: "Uranus is an ice giant with a blue-green atmosphere and an unusually tilted rotation axis.",
        highlight: "Its extreme axial tilt gives Uranus very unusual seasons lasting many Earth years."
    },
    {
        id: "neptune", name: "Neptune", group: "giant", groupLabel: "Ice giant", orbitSize: 91, periodSeconds: 47, phase: 285,
        surface: "radial-gradient(circle at 32% 28%, #b5d8ff, #3e78d0 54%, #202f86)", glow: "rgba(92, 140, 255, 0.85)", size: 16,
        distance: "4.50 billion km", diameter: "49,244 km", year: "164.8 Earth years",
        summary: "Neptune is the farthest major planet from the Sun and an ice giant with a dynamic, windy atmosphere.",
        highlight: "Neptune was the first planet located through mathematical predictions before it was directly observed."
    },
    {
        id: "ceres", name: "Ceres", group: "dwarf", groupLabel: "Dwarf planet · asteroid belt", orbitSize: 49, periodSeconds: 17, phase: 15,
        surface: "radial-gradient(circle at 32% 28%, #ece9df, #888a91 58%, #4c5261)", glow: "rgba(212, 218, 227, 0.8)", size: 11,
        distance: "413.7 million km", diameter: "About 939 km", year: "4.6 Earth years",
        summary: "Ceres is the largest object in the asteroid belt and the only dwarf planet in the inner Solar System.",
        highlight: "NASA's Dawn spacecraft found bright deposits of salts inside some of Ceres's craters."
    },
    {
        id: "pluto", name: "Pluto", group: "dwarf", groupLabel: "Dwarf planet · Kuiper Belt", orbitSize: 84, periodSeconds: 43, phase: 70,
        surface: "radial-gradient(circle at 32% 28%, #ffe2ce, #bb887e 56%, #654d67)", glow: "rgba(219, 171, 165, 0.8)", size: 11,
        distance: "5.91 billion km", diameter: "About 2,377 km", year: "248 Earth years",
        summary: "Pluto is a dwarf planet in the Kuiper Belt with mountains, glaciers, and a thin atmosphere that changes with its orbit.",
        highlight: "NASA's New Horizons spacecraft flew past Pluto in 2015 and revealed a surprisingly varied surface."
    },
    {
        id: "haumea", name: "Haumea", group: "dwarf", groupLabel: "Dwarf planet · Kuiper Belt", orbitSize: 87, periodSeconds: 48, phase: 215,
        surface: "radial-gradient(circle at 32% 28%, #fff7e6, #b9bec9 55%, #727d92)", glow: "rgba(218, 228, 255, 0.8)", size: 10,
        distance: "About 6.45 billion km", diameter: "About 1,600 km (longest axis)", year: "About 284 Earth years",
        summary: "Haumea is a rapidly rotating dwarf planet beyond Neptune, known for its elongated shape and icy surface.",
        highlight: "Haumea has two known moons and a ring; its fast rotation stretches it into an oval shape."
    },
    {
        id: "makemake", name: "Makemake", group: "dwarf", groupLabel: "Dwarf planet · Kuiper Belt", orbitSize: 89, periodSeconds: 52, phase: 325,
        surface: "radial-gradient(circle at 32% 28%, #ffe5c7, #bd785f 55%, #683f58)", glow: "rgba(247, 176, 130, 0.8)", size: 10,
        distance: "About 6.85 billion km", diameter: "About 1,430 km", year: "About 306 Earth years",
        summary: "Makemake is a cold dwarf planet in the Kuiper Belt, discovered in 2005.",
        highlight: "Frozen methane has been detected on its surface, despite its extreme distance from the Sun."
    },
    {
        id: "eris", name: "Eris", group: "dwarf", groupLabel: "Dwarf planet · scattered disc", orbitSize: 93, periodSeconds: 58, phase: 155,
        surface: "radial-gradient(circle at 32% 28%, #fff, #c5d4eb 53%, #6d7897)", glow: "rgba(203, 224, 255, 0.85)", size: 11,
        distance: "About 10.1 billion km", diameter: "About 2,326 km", year: "About 558 Earth years",
        summary: "Eris is a distant dwarf planet in the scattered disc, beyond the main Kuiper Belt.",
        highlight: "The discovery of Eris helped prompt the International Astronomical Union to define the dwarf-planet category."
    }
];

const filters = [
    ["all", "All bodies"],
    ["planets", "Eight planets"],
    ["terrestrial", "Terrestrial"],
    ["giant", "Giant planets"],
    ["dwarf", "Dwarf planets"]
];

const regions = {
    asteroid: {
        id: "asteroid", name: "Asteroid Belt", groupLabel: "Small-body region · between Mars and Jupiter",
        distanceLabel: "Approximate distance from Sun", distance: "About 2.1–3.3 AU (315–495 million km)",
        diameterLabel: "What it contains", diameter: "Rocky and metallic small bodies",
        yearLabel: "Orbital periods", year: "Vary by object",
        summary: "The main asteroid belt is a broad region of rocky and metallic bodies orbiting between Mars and Jupiter.",
        highlight: "It is not a densely packed field: spacecraft can travel through it without navigating around a continuous stream of rocks.",
        surface: "radial-gradient(circle, #f8dfb2, #9d825e 70%, #4f4350)",
        glow: "rgba(227, 187, 129, 0.75)",
        zoomLevel: 1
    },
    kuiper: {
        id: "kuiper", name: "Kuiper Belt", groupLabel: "Distant region · beyond Neptune",
        distanceLabel: "Approximate distance from Sun", distance: "About 30–50 AU",
        diameterLabel: "What it contains", diameter: "Icy bodies, including Pluto",
        yearLabel: "Orbital periods", year: "Range from decades to centuries",
        summary: "The Kuiper Belt is a broad region beyond Neptune containing icy remnants from the formation of the Solar System.",
        highlight: "Pluto, Haumea, and Makemake are Kuiper Belt dwarf planets. Choose the Dwarf planets filter to show their markers.",
        surface: "radial-gradient(circle, #d6e0ff, #798ab7 70%, #34395e)",
        glow: "rgba(149, 173, 255, 0.8)",
        zoomLevel: 2
    },
    oort: {
        id: "oort", name: "Oort Cloud", groupLabel: "Hypothesized distant comet reservoir",
        distanceLabel: "Estimated inner edge", distance: "About 2,000–5,000 AU",
        diameterLabel: "Estimated outer edge", diameter: "May extend to about 100,000 AU",
        yearLabel: "Orbital timescales", year: "Some objects may take millions of years",
        summary: "The Oort Cloud is a proposed, roughly spherical reservoir of icy bodies surrounding the Solar System far beyond the Kuiper Belt.",
        highlight: "It has not been directly observed as a cloud; its existence is inferred in part from the paths of long-period comets, and its boundaries remain uncertain.",
        surface: "radial-gradient(circle, #e8dcff, #957bc4 70%, #44365f)",
        glow: "rgba(194, 154, 255, 0.85)",
        zoomLevel: 3
    },
    nearbyStars: {
        id: "nearbyStars", name: "Solar Neighborhood", groupLabel: "Nearby stars",
        distanceLabel: "Approximate extent shown", distance: "About 20 light-years",
        diameterLabel: "Objects in this region", diameter: "Nearby stars, brown dwarfs, and planets",
        yearLabel: "Nearest star system", year: "Alpha Centauri, about 4.3 light-years away",
        summary: "The Solar Neighborhood is the region of nearby stars around the Sun. Most stars here are faint red dwarfs.",
        highlight: "Distances and marker positions in this view are schematic; the stars are separated by immense stretches of space.",
        surface: "radial-gradient(circle, #fff4d1, #a7c8ff 55%, #3b4c85)",
        glow: "rgba(167, 200, 255, 0.85)",
        zoomLevel: 4
    },
    milkyWay: {
        id: "milkyWay", name: "Milky Way", groupLabel: "Barred spiral galaxy",
        distanceLabel: "Solar System's distance from galactic center", distance: "About 26,000 light-years",
        diameterLabel: "Approximate diameter", diameter: "About 100,000 light-years",
        yearLabel: "One orbit around the galaxy", year: "About 225–250 million years",
        summary: "The Milky Way is the galaxy that contains our Sun, billions of other stars, and vast clouds of gas and dust.",
        highlight: "The Sun lies in the Orion Spur, well away from the Milky Way's central region.",
        surface: "radial-gradient(circle, #d6e0ff, #798ab7 70%, #34395e)",
        glow: "rgba(149, 173, 255, 0.8)",
        zoomLevel: 5
    },
    localGroup: {
        id: "localGroup", name: "Local Group", groupLabel: "Galaxy group",
        distanceLabel: "Approximate span", distance: "About 10 million light-years",
        diameterLabel: "Members", diameter: "More than 80 galaxies",
        yearLabel: "Largest members", year: "Milky Way, Andromeda, and Triangulum",
        summary: "The Local Group is the collection of galaxies held together by gravity around the Milky Way and Andromeda.",
        highlight: "The Milky Way and Andromeda are the group's two largest galaxies.",
        surface: "radial-gradient(circle, #e8dcff, #957bc4 70%, #44365f)",
        glow: "rgba(194, 154, 255, 0.85)",
        zoomLevel: 6
    },
    laniakea: {
        id: "laniakea", name: "Laniakea Supercluster", groupLabel: "Supercluster of galaxies",
        distanceLabel: "Approximate span", distance: "About 520 million light-years",
        diameterLabel: "What it contains", diameter: "Many galaxy groups and clusters, including the Local Group",
        yearLabel: "Our location", year: "The Milky Way is near its outskirts",
        summary: "Laniakea is a vast region of galaxy flows that includes the Local Group and the Virgo Cluster.",
        highlight: "Its boundary is defined by galaxy motions and is approximate, rather than a sharply bounded structure.",
        surface: "radial-gradient(circle, #d9e3ff, #7d8fdb 55%, #34395e)",
        glow: "rgba(153, 171, 255, 0.85)",
        zoomLevel: 7
    },
    cosmicWeb: {
        id: "cosmicWeb", name: "Cosmic Web", groupLabel: "Large-scale structure of the universe",
        distanceLabel: "Structure shown", distance: "Spans billions of light-years",
        diameterLabel: "Main features", diameter: "Galaxy filaments, clusters, and vast voids",
        yearLabel: "What traces the web", year: "Galaxies and the distribution of matter",
        summary: "On the largest scales, galaxies gather into filaments and walls around enormous, sparsely populated voids.",
        highlight: "The web is a map of matter's large-scale distribution, not a set of solid strands in space.",
        surface: "radial-gradient(circle, #d7efff, #6e80c7 70%, #34395e)",
        glow: "rgba(143, 234, 255, 0.9)",
        zoomLevel: 8
    },
    observableUniverse: {
        id: "observableUniverse", name: "Observable Universe", groupLabel: "The region of the universe we can observe",
        distanceLabel: "Approximate diameter", distance: "About 93 billion light-years",
        diameterLabel: "Approximate radius", diameter: "About 46.5 billion light-years",
        yearLabel: "What sets its limit", year: "The finite age of the universe and the expansion of space",
        summary: "The observable universe is the region from which light has had time to reach us since the early universe.",
        highlight: "Its apparent limit is a horizon, not a physical wall; the entire universe may extend much farther.",
        surface: "radial-gradient(circle, #d7efff, #6e80c7 70%, #34395e)",
        glow: "rgba(143, 234, 255, 0.9)",
        zoomLevel: 9
    }
};

const zoomLevels = [
    {
        label: "Planetary system",
        description: "Start with the Sun and planets. The asteroid belt is between Mars and Jupiter.",
        region: null,
        journey: "Earth orbits the Sun at 1 AU. Neptune averages about 30 AU away, and even that is only the beginning of this journey.",
        topicHref: "Solar System.html",
        topicText: "Explore the Solar System"
    },
    {
        label: "Asteroid Belt",
        description: "Zoom outward to the main asteroid belt, about 2.1–3.3 AU from the Sun.",
        region: "asteroid",
        journey: "Between Mars and Jupiter, the asteroid belt is vast and mostly empty. Its many objects are separated by enormous distances.",
        topicHref: "Asteroids.html",
        topicText: "Explore asteroids"
    },
    {
        label: "Kuiper Belt",
        description: "Continue outward past Neptune to the Kuiper Belt, roughly 30–50 AU from the Sun.",
        region: "kuiper",
        journey: "Beyond Neptune, icy remnants orbit the Sun. Pluto is one of the larger known worlds in this distant belt.",
        topicHref: "Dwarf Planet.html",
        topicText: "Meet the dwarf planets"
    },
    {
        label: "Oort Cloud",
        description: "At the Solar System's outermost zoom, the hypothesized Oort Cloud may extend to roughly 100,000 AU. Its actual edge is uncertain.",
        region: "oort",
        journey: "The Oort Cloud is a hypothesized reservoir of icy bodies inferred from long-period comets; it has not been directly seen as a cloud.",
        topicHref: "https://science.nasa.gov/solar-system/oort-cloud/",
        topicText: "NASA: the Oort Cloud",
        topicTarget: "_blank"
    },
    {
        label: "Nearby stars",
        description: "Leave the Oort Cloud behind and explore stars within about 20 light-years of the Sun. Their positions are schematic.",
        region: "nearbyStars",
        journey: "Our nearest stellar neighbor, Proxima Centauri, is more than four light-years away. Interstellar distances dwarf the Solar System.",
        topicHref: "Stars.html",
        topicText: "Explore stars"
    },
    {
        label: "Milky Way",
        description: "Zoom out to the Milky Way, a barred spiral galaxy about 100,000 light-years across.",
        region: "milkyWay",
        journey: "The Sun is one star among hundreds of billions in the Milky Way, orbiting the galactic center roughly every 230 million years.",
        topicHref: "Stars.html",
        topicText: "Explore stars and galaxies"
    },
    {
        label: "Local Group",
        description: "The Milky Way belongs to the Local Group, a collection of more than 80 galaxies spanning roughly 10 million light-years.",
        region: "localGroup",
        journey: "The Milky Way, Andromeda, and dozens of smaller galaxies form a gravitationally bound neighborhood called the Local Group.",
        topicHref: "Multiverse.html",
        topicText: "Explore the wider universe"
    },
    {
        label: "Laniakea Supercluster",
        description: "The Local Group is part of Laniakea, a broad region of galaxy flows about 520 million light-years across.",
        region: "laniakea",
        journey: "Laniakea includes the Local Group and the Virgo Cluster. Its outline follows galaxy motions, so its boundary is not a sharp edge.",
        topicHref: "Multiverse.html",
        topicText: "Explore cosmic structures"
    },
    {
        label: "Cosmic Web",
        description: "Zoom farther out to see the universe's large-scale pattern of galaxy filaments, clusters, and vast voids.",
        region: "cosmicWeb",
        journey: "Across immense distances, galaxies trace filaments and walls around huge voids. The pattern is shaped by gravity and dark matter.",
        topicHref: "Cosmic Inflation.html",
        topicText: "Explore cosmic inflation"
    },
    {
        label: "Observable Universe",
        description: "At the widest view, the observable universe is about 93 billion light-years across. Its horizon is not a physical edge.",
        region: "observableUniverse",
        journey: "We can observe a region about 93 billion light-years across because space expanded while ancient light traveled toward us. The universe may extend farther.",
        topicHref: "Big Bang Theory.html",
        topicText: "Explore the Big Bang"
    }
];

const solarMap = document.getElementById("solar-map");
const orbitContainer = document.getElementById("orbit-container");
const mapFilters = document.getElementById("map-filters");
const worldPicker = document.getElementById("world-picker");
const mapButtons = [];
const filterButtons = [];
const regionButtons = [];
const journeyCounter = document.getElementById("journey-counter");
const journeyCopy = document.getElementById("journey-copy");
const journeyStopTitle = document.getElementById("journey-stop-title");
const journeyProgress = document.getElementById("journey-progress");
const journeyPrevious = document.getElementById("journey-previous");
const journeyNext = document.getElementById("journey-next");
const journeyTopicLink = document.getElementById("journey-topic-link");
let journeyStarted = false;
let activeJourneyStop = 0;

function updateJourneyPanel(stopIndex) {
    const stop = zoomLevels[stopIndex];
    activeJourneyStop = stopIndex;
    journeyCounter.textContent = `Stop ${stopIndex + 1} of ${zoomLevels.length}`;
    journeyStopTitle.textContent = stop.label;
    journeyCopy.textContent = stop.journey;
    journeyProgress.value = stopIndex + 1;
    journeyProgress.setAttribute("aria-valuetext", `Stop ${stopIndex + 1} of ${zoomLevels.length}: ${stop.label}`);
    journeyPrevious.disabled = stopIndex === 0;
    journeyNext.textContent = stopIndex === zoomLevels.length - 1 ? "Restart journey" : "Next stop";
    journeyTopicLink.href = stop.topicHref;
    journeyTopicLink.textContent = stop.topicText;
    journeyTopicLink.hidden = false;

    if (stop.topicTarget) {
        journeyTopicLink.setAttribute("target", stop.topicTarget);
        journeyTopicLink.setAttribute("rel", "noopener noreferrer");
    } else {
        journeyTopicLink.removeAttribute("target");
        journeyTopicLink.removeAttribute("rel");
    }
}

function showDetails(entity) {
    document.getElementById("world-name").textContent = entity.name;
    document.getElementById("world-category").textContent = entity.groupLabel;
    document.getElementById("world-summary").textContent = entity.summary;
    document.getElementById("world-distance-label").textContent = entity.distanceLabel || "Average distance from Sun";
    document.getElementById("world-distance").textContent = entity.distance;
    document.getElementById("world-diameter-label").textContent = entity.diameterLabel || "Diameter";
    document.getElementById("world-diameter").textContent = entity.diameter;
    document.getElementById("world-year-label").textContent = entity.yearLabel || "One orbit around the Sun";
    document.getElementById("world-year").textContent = entity.year;
    document.getElementById("world-highlight").textContent = entity.highlight;
    document.getElementById("world-indicator").style.setProperty("--planet-surface", entity.surface);
    document.getElementById("world-indicator").style.setProperty("--planet-glow", entity.glow);
}

function setSelectedWorld(world) {
    showDetails(world);

    mapButtons.forEach(({ mapButton, chip, item }) => {
        const selected = item.id === world.id;
        mapButton.classList.toggle("selected", selected);
        chip.classList.toggle("selected", selected);
        mapButton.setAttribute("aria-pressed", String(selected));
        chip.setAttribute("aria-pressed", String(selected));
    });

    document.getElementById("sun-button").classList.remove("selected");
    document.getElementById("sun-button").setAttribute("aria-pressed", "false");
    regionButtons.forEach(({ button }) => {
        button.classList.remove("selected");
        button.setAttribute("aria-pressed", "false");
    });
}

function selectSun() {
    const sun = {
        id: "sun",
        name: "The Sun",
        groupLabel: "G-type main-sequence star",
        distance: "Center of the Solar System",
        diameter: "About 1.39 million km",
        year: "About 225–250 million years around the Milky Way",
        summary: "The Sun is the star at the center of our planetary system. Its gravity holds the Solar System together, and its energy powers Earth's climate and most life.",
        highlight: "More than 99.8% of the Solar System's total mass is in the Sun.",
        surface: "radial-gradient(circle at 32% 28%, #fffbd9, #ffae32 60%, #ed4e26)",
        glow: "rgba(255, 174, 50, 0.9)"
    };
    showDetails({ ...sun, yearLabel: "One orbit around the Milky Way" });
    mapButtons.forEach(({ mapButton, chip }) => {
        mapButton.classList.remove("selected");
        chip.classList.remove("selected");
        mapButton.setAttribute("aria-pressed", "false");
        chip.setAttribute("aria-pressed", "false");
    });
    regionButtons.forEach(({ button }) => {
        button.classList.remove("selected");
        button.setAttribute("aria-pressed", "false");
    });
    document.getElementById("sun-button").classList.add("selected");
    document.getElementById("sun-button").setAttribute("aria-pressed", "true");
}

function selectRegion(regionId) {
    const region = regions[regionId];
    showDetails(region);
    mapButtons.forEach(({ mapButton, chip }) => {
        mapButton.classList.remove("selected");
        chip.classList.remove("selected");
        mapButton.setAttribute("aria-pressed", "false");
        chip.setAttribute("aria-pressed", "false");
    });
    document.getElementById("sun-button").classList.remove("selected");
    document.getElementById("sun-button").setAttribute("aria-pressed", "false");
    regionButtons.forEach(({ button, id }) => {
        const selected = id === regionId;
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
    });
}

function setZoom(levelIndex) {
    const level = zoomLevels[levelIndex];
    solarMap.dataset.zoom = String(levelIndex);
    document.getElementById("zoom-value").textContent = level.label;
    document.getElementById("zoom-description").textContent = level.description;
    const slider = document.getElementById("zoom-slider");
    slider.value = String(levelIndex);
    slider.setAttribute("aria-valuetext", level.label);

    if (level.region) {
        selectRegion(level.region);
    } else {
        const selected = mapButtons.find(({ mapButton, orbit }) => mapButton.classList.contains("selected") && !orbit.hidden);
        const visibleWorld = selected || mapButtons.find(({ orbit }) => !orbit.hidden);
        if (visibleWorld) setSelectedWorld(visibleWorld.item);
    }

    if (journeyStarted) updateJourneyPanel(levelIndex);
}

function createWorld(item) {
    const orbit = document.createElement("div");
    orbit.className = "orbit";
    orbit.style.setProperty("--orbit-size", `${item.orbitSize}%`);

    const track = document.createElement("div");
    track.className = "orbit-track";
    track.setAttribute("aria-hidden", "true");

    const spinner = document.createElement("div");
    spinner.className = "orbit-spinner";
    spinner.style.setProperty("--orbit-duration", `${item.periodSeconds}s`);
    const animationDelay = `${-item.periodSeconds * item.phase / 360}s`;
    spinner.style.setProperty("--orbit-delay", animationDelay);
    spinner.style.animationDelay = animationDelay;

    const mapButton = document.createElement("button");
    mapButton.type = "button";
    mapButton.className = "planet-button";
    mapButton.setAttribute("aria-label", `Select ${item.name}`);
    mapButton.setAttribute("aria-pressed", "false");
    mapButton.title = item.name;

    const sphere = document.createElement("span");
    sphere.className = "planet-sphere";
    sphere.dataset.world = item.id;
    sphere.setAttribute("aria-hidden", "true");
    sphere.style.setProperty("--body-size", `${item.size}px`);
    sphere.style.setProperty("--planet-surface", item.surface);
    sphere.style.setProperty("--planet-glow", item.glow);
    mapButton.append(sphere);

    const label = document.createElement("span");
    label.className = "planet-label";
    label.textContent = item.name;
    mapButton.append(label);
    mapButton.addEventListener("click", () => setSelectedWorld(item));
    spinner.append(mapButton);
    orbit.append(track, spinner);
    orbitContainer.append(orbit);

    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "world-chip";
    chip.setAttribute("aria-pressed", "false");
    chip.style.setProperty("--planet-surface", item.surface);
    chip.style.setProperty("--planet-glow", item.glow);
    const dot = document.createElement("span");
    dot.className = "chip-dot";
    dot.setAttribute("aria-hidden", "true");
    const name = document.createElement("span");
    name.textContent = item.name;
    chip.append(dot, name);
    chip.addEventListener("click", () => setSelectedWorld(item));
    worldPicker.append(chip);
    mapButtons.push({ mapButton, chip, orbit, item });
}

function applyFilter(filterId) {
    filterButtons.forEach(({ button, id }) => {
        const selected = id === filterId;
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    mapButtons.forEach(({ orbit, chip, item }) => {
        const isVisible = filterId === "all" || (filterId === "planets" ? item.group !== "dwarf" : item.group === filterId);
        orbit.hidden = !isVisible;
        chip.hidden = !isVisible;
    });

    const selected = mapButtons.find(({ mapButton }) => mapButton.classList.contains("selected"));
    if (!selected || selected.orbit.hidden) {
        const firstVisible = mapButtons.find(({ orbit }) => !orbit.hidden);
        if (firstVisible) setSelectedWorld(firstVisible.item);
    }
}

filters.forEach(([id, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "map-filter";
    button.textContent = label;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => applyFilter(id));
    mapFilters.append(button);
    filterButtons.push({ button, id });
});

worlds.forEach(createWorld);
document.getElementById("sun-button").addEventListener("click", selectSun);
setSelectedWorld(worlds.find((world) => world.id === "earth"));
applyFilter("planets");

[
    ["asteroid", document.getElementById("asteroid-button")],
    ["kuiper", document.getElementById("kuiper-button")],
    ["oort", document.getElementById("oort-button")],
    ["nearbyStars", document.getElementById("nearby-stars-button")],
    ["milkyWay", document.getElementById("milky-way-button")],
    ["localGroup", document.getElementById("local-group-button")],
    ["laniakea", document.getElementById("laniakea-button")],
    ["cosmicWeb", document.getElementById("cosmic-web-button")],
    ["observableUniverse", document.getElementById("observable-universe-button")]
].forEach(([id, button]) => {
    button.setAttribute("aria-label", `Explore the ${regions[id].name}`);
    button.addEventListener("click", () => {
        journeyStarted = true;
        setZoom(regions[id].zoomLevel);
    });
    regionButtons.push({ id, button });
});

const zoomSlider = document.getElementById("zoom-slider");
zoomSlider.addEventListener("input", () => {
    journeyStarted = true;
    setZoom(Number(zoomSlider.value));
});

journeyNext.addEventListener("click", () => {
    if (!journeyStarted) {
        journeyStarted = true;
        setZoom(0);
        return;
    }

    const nextStop = activeJourneyStop === zoomLevels.length - 1 ? 0 : activeJourneyStop + 1;
    setZoom(nextStop);
});
journeyPrevious.addEventListener("click", () => {
    if (journeyStarted && activeJourneyStop > 0) setZoom(activeJourneyStop - 1);
});

setZoom(0);

const motionToggle = document.getElementById("motion-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (reducedMotion.matches) {
    solarMap.classList.add("motion-paused");
    motionToggle.textContent = "Motion reduced by device setting";
    motionToggle.disabled = true;
    motionToggle.setAttribute("aria-label", "Orbital animation disabled because reduced motion is enabled");
} else {
    motionToggle.addEventListener("click", () => {
        const paused = solarMap.classList.toggle("motion-paused");
        solarMap.querySelectorAll(".orbit-spinner").forEach((spinner) => {
            spinner.style.animationPlayState = paused ? "paused" : "running";
        });
        document.querySelector(".sun-button").style.animationPlayState = paused ? "paused" : "running";
        motionToggle.textContent = paused ? "Resume orbits" : "Pause orbits";
        motionToggle.setAttribute("aria-pressed", String(paused));
    });
}
