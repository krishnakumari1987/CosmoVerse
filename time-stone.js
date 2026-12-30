const timelines = [
    {
        name: "The New York Incursion",
        difficulty: "Temporal scan: standard",
        hint: "Hint: A plan is formed before the final strike.",
        events: [
            { title: "Portal opens", detail: "A glowing gateway appears over New York.", order: 2 },
            { title: "The plan begins", detail: "Doctor Strange reveals a dangerous possibility.", order: 1 },
            { title: "Heroes assemble", detail: "The Avengers gather around the Sanctum.", order: 3 },
            { title: "The timeline turns", detail: "The Time Stone rewrites the final approach.", order: 4 }
        ]
    },
    {
        name: "The Wakandan Guardian",
        difficulty: "Temporal scan: advanced",
        hint: "Hint: Reconstruction must happen before the shield rises.",
        events: [
            { title: "The shield rises", detail: "Wakanda prepares its final line of defense.", order: 3 },
            { title: "A lost artifact", detail: "A chrono-fragment falls beyond the border.", order: 1 },
            { title: "The relic is restored", detail: "The fragment locks back into the timeline.", order: 2 },
            { title: "The future holds", detail: "The altered future is stabilized.", order: 4 }
        ]
    },
    {
        name: "The Infinity Eclipse",
        difficulty: "Temporal scan: master",
        hint: "Hint: Every great escape begins with a warning.",
        events: [
            { title: "The warning arrives", detail: "A time echo flashes across the ship.", order: 1 },
            { title: "A path is chosen", detail: "The team separates from the doomed route.", order: 2 },
            { title: "Thanos appears", detail: "The Eclipse closes around the escape team.", order: 3 },
            { title: "The loop closes", detail: "The stone freezes the final outcome.", order: 4 }
        ]
    }
];

const eventList = document.getElementById("eventList");
const timelineNumber = document.getElementById("timelineNumber");
const timelineName = document.getElementById("timelineName");
const difficulty = document.getElementById("difficulty");
const hintText = document.getElementById("hintText");
const statusMessage = document.getElementById("missionStatus");
const progressLabel = document.getElementById("progressLabel");
const progressFill = document.getElementById("progressFill");
const energyOutput = document.getElementById("energy");
const scoreOutput = document.getElementById("score");

let timelineIndex = 0;
let energy = 3;
let secured = 0;
let events = [];
let completed = false;

function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function loadTimeline(index) {
    const timeline = timelines[index];
    completed = false;
    events = shuffle(timeline.events);
    timelineNumber.textContent = `Timeline ${String(index + 1).padStart(2, "0")}`;
    timelineName.textContent = timeline.name;
    difficulty.textContent = timeline.difficulty;
    hintText.textContent = timeline.hint;
    progressLabel.textContent = `Timeline ${index + 1} / ${timelines.length}`;
    progressFill.style.width = `${((index + 1) / timelines.length) * 100}%`;
    statusMessage.textContent = "Study the clues and place the events in chronological order.";
    statusMessage.className = "mission-status";
    document.getElementById("submitButton").disabled = false;
    document.getElementById("submitButton").textContent = "Restore timeline →";
    renderEvents();
}

function renderEvents() {
    eventList.innerHTML = "";
    events.forEach((event, index) => {
        const card = document.createElement("article");
        card.className = "event-card";
        card.dataset.id = event.order;

        const order = document.createElement("span");
        order.className = "event-order";
        order.textContent = String(index + 1).padStart(2, "0");

        const copy = document.createElement("div");
        copy.className = "event-copy";
        copy.innerHTML = `<strong>${event.title}</strong><small>${event.detail}</small>`;

        const controls = document.createElement("div");
        controls.className = "event-controls";

        const up = document.createElement("button");
        up.type = "button";
        up.className = "move-button";
        up.setAttribute("aria-label", `Move ${event.title} earlier`);
        up.textContent = "▲";
        up.disabled = index === 0 || completed;
        up.addEventListener("click", () => moveEvent(index, -1));

        const down = document.createElement("button");
        down.type = "button";
        down.className = "move-button";
        down.setAttribute("aria-label", `Move ${event.title} later`);
        down.textContent = "▼";
        down.disabled = index === events.length - 1 || completed;
        down.addEventListener("click", () => moveEvent(index, 1));

        controls.append(up, down);
        card.append(order, copy, controls);
        eventList.appendChild(card);
    });
}

function moveEvent(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= events.length) return;
    [events[index], events[target]] = [events[target], events[index]];
    renderEvents();
}

function restoreTimeline() {
    if (completed) return;

    const cards = [...eventList.querySelectorAll(".event-card")];
    let correctCount = 0;
    cards.forEach((card, index) => {
        const isCorrect = Number(card.dataset.id) === index + 1;
        card.classList.toggle("correct", isCorrect);
        card.classList.toggle("wrong", !isCorrect);
        if (isCorrect) correctCount++;
    });

    if (correctCount === events.length) {
        completed = true;
        secured++;
        scoreOutput.textContent = `${secured} / ${timelines.length}`;
        statusMessage.textContent = "Timeline restored. The Time Stone locks this reality in place.";
        statusMessage.className = "mission-status success";
        document.getElementById("submitButton").textContent =
            timelineIndex < timelines.length - 1 ? "Enter next timeline →" : "Adventure complete";

        document.querySelectorAll(".move-button").forEach(button => { button.disabled = true; });
    } else {
        statusMessage.textContent = `${correctCount} of ${events.length} events are in the right position. Reorder the red cards.`;
        statusMessage.className = "mission-status failure";
    }
}

function handleSubmit() {
    if (completed) {
        if (timelineIndex < timelines.length - 1) {
            timelineIndex++;
            loadTimeline(timelineIndex);
        } else {
            statusMessage.textContent = "All timelines secured. Reality is stable!";
            statusMessage.className = "mission-status success";
            document.getElementById("submitButton").disabled = true;
        }
        return;
    }
    restoreTimeline();
}

function rewind() {
    if (energy <= 0 || completed) return;
    energy--;
    energyOutput.textContent = energy;
    events = shuffle(events);
    renderEvents();
    statusMessage.textContent = `Timeline rewound. ${energy} rewind${energy === 1 ? "" : "s"} remain.`;
    statusMessage.className = "mission-status";

    if (energy === 0) {
        document.getElementById("rewindButton").disabled = true;
    }
}

function resetAdventure() {
    timelineIndex = 0;
    energy = 3;
    secured = 0;
    energyOutput.textContent = energy;
    scoreOutput.textContent = "0 / 3";
    document.getElementById("rewindButton").disabled = false;
    loadTimeline(0);
}

document.getElementById("submitButton").addEventListener("click", handleSubmit);
document.getElementById("rewindButton").addEventListener("click", rewind);
document.getElementById("resetButton").addEventListener("click", resetAdventure);

loadTimeline(0);
