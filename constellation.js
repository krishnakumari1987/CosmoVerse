const destinations = [
    {
        id: "home",
        title: "CosmoVerse Home",
        type: "Starting point",
        description: "Begin your journey at the heart of the universe.",
        link: "index.html",
        x: 48,
        y: 50,
        color: "#91efca"
    },
    {
        id: "solar",
        title: "Solar System",
        type: "Planetary realm",
        description: "Explore our star, planets, moons, and asteroids.",
        link: "Solar System.html",
        x: 19,
        y: 32,
        color: "#ffd48a"
    },
    {
        id: "planets",
        title: "Planets",
        type: "Worlds",
        description: "Visit the diverse worlds that orbit our Sun.",
        link: "Planets.html",
        x: 31,
        y: 72,
        color: "#72dff3"
    },
    {
        id: "stars",
        title: "Stars",
        type: "Stellar science",
        description: "Discover the lights that shape galaxies.",
        link: "Stars.html",
        x: 66,
        y: 22,
        color: "#fff0a8"
    },
    {
        id: "nebula",
        title: "Nebulae",
        type: "Cosmic clouds",
        description: "Find stellar nurseries and clouds of interstellar dust.",
        link: "Nebula.html",
        x: 79,
        y: 55,
        color: "#caa9ff"
    },
    {
        id: "missions",
        title: "Space Missions",
        type: "Human reach",
        description: "Follow NASA, ISRO, Roscosmos, and CNSA missions.",
        link: "NASA.html",
        x: 62,
        y: 82,
        color: "#82baff"
    }
];

const connections = [
    ["home", "solar"],
    ["home", "planets"],
    ["home", "stars"],
    ["home", "nebula"],
    ["home", "missions"],
    ["solar", "planets"],
    ["stars", "nebula"],
    ["planets", "missions"]
];

const map = document.getElementById("constellation-map");
const nodesContainer = document.getElementById("constellation-nodes");
const lines = document.getElementById("constellation-lines");
const canvas = document.getElementById("starfield");
const context = canvas.getContext("2d");

const routeType = document.getElementById("route-type");
const routeTitle = document.getElementById("route-title");
const routeDescription = document.getElementById("route-description");
const routeLink = document.getElementById("route-link");
const resetButton = document.getElementById("reset-view");

let stars = [];
let activeId = "home";

function getDestination(id) {
    return destinations.find((destination) => destination.id === id);
}

function positionFromDestination(destination) {
    return {
        x: destination.x / 100 * 1000,
        y: destination.y / 100 * 620
    };
}

function renderNodes() {
    nodesContainer.innerHTML = "";

    destinations.forEach((destination) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `star-node${destination.id === activeId ? " active" : ""}`;
        button.dataset.destinationId = destination.id;
        button.style.left = `${destination.x}%`;
        button.style.top = `${destination.y}%`;
        button.style.setProperty("--node-color", destination.color);
        button.setAttribute("aria-label", `Inspect ${destination.title}`);
        button.innerHTML = `<span class="star-label">${destination.title}</span>`;

        button.addEventListener("mouseenter", () => selectDestination(destination.id, false));
        button.addEventListener("focus", () => selectDestination(destination.id, false));
        button.addEventListener("click", () => selectDestination(destination.id, true));

        nodesContainer.appendChild(button);
    });
}

function renderLines() {
    lines.innerHTML = "";

    connections.forEach(([firstId, secondId]) => {
        const first = positionFromDestination(getDestination(firstId));
        const second = positionFromDestination(getDestination(secondId));
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");

        line.setAttribute("x1", first.x);
        line.setAttribute("y1", first.y);
        line.setAttribute("x2", second.x);
        line.setAttribute("y2", second.y);
        line.setAttribute("class", "constellation-line");
        line.dataset.first = firstId;
        line.dataset.second = secondId;
        lines.appendChild(line);
    });

    updateActiveLines();
}

function updateActiveLines() {
    lines.querySelectorAll(".constellation-line").forEach((line) => {
        const isActive = line.dataset.first === activeId || line.dataset.second === activeId;
        line.classList.toggle("active", isActive);
    });
}

function selectDestination(id, keepActive) {
    const destination = getDestination(id);
    if (!destination) return;

    if (keepActive) activeId = id;

    document.querySelectorAll(".star-node").forEach((node) => {
        node.classList.toggle("active", node.dataset.destinationId === (keepActive ? id : activeId));
    });

    routeType.textContent = destination.type;
    routeTitle.textContent = destination.title;
    routeDescription.textContent = destination.description;
    routeLink.href = destination.link;
    routeLink.innerHTML = `Enter destination <span aria-hidden="true">→</span>`;

    if (keepActive) updateActiveLines();
}

function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;
    const rect = map.getBoundingClientRect();
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const starCount = Math.max(70, Math.round(rect.width * rect.height / 5200));
    stars = Array.from({ length: starCount }, (_, index) => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        radius: index % 11 === 0 ? 1.1 : Math.random() * 0.75 + 0.2,
        alpha: Math.random() * 0.6 + 0.2,
        speed: Math.random() * 0.012 + 0.004,
        phase: Math.random() * Math.PI * 2
    }));
}

function drawStarfield(time = 0) {
    const rect = canvas.getBoundingClientRect();
    context.clearRect(0, 0, rect.width, rect.height);

    stars.forEach((star) => {
        const twinkle = star.alpha + Math.sin(time * star.speed + star.phase) * 0.25;
        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(220, 237, 255, ${Math.max(0.12, twinkle)})`;
        context.fill();
    });

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        requestAnimationFrame(drawStarfield);
    }
}

resetButton.addEventListener("click", () => {
    activeId = "home";
    selectDestination("home", true);
});

window.addEventListener("resize", () => {
    resizeCanvas();
    drawStarfield();
});

renderNodes();
renderLines();
selectDestination("home", true);
resizeCanvas();
drawStarfield();
