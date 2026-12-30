const stops = [
    {
        id: "strings",
        name: "Strings",
        label: "Theoretical frontier",
        value: "Not measured · model-dependent",
        measure: "Not measured · model-dependent",
        description: "String theory proposes that fundamental objects may be tiny vibrating strings. No string has been observed, and its length is not known.",
        note: "Some models place the string scale near the Planck length, about 1.6 × 10⁻³⁵ m. This is a theoretical reference, not a measured string size."
    },
    {
        id: "planck",
        name: "Planck length",
        label: "A theoretical scale",
        value: "1.616 × 10⁻³⁵ m",
        measure: "1.616 × 10⁻³⁵ metres",
        description: "This length is built from fundamental constants and marks a scale where quantum gravity is expected to matter.",
        note: "The Planck length is not a measured particle size or a proven smallest possible length."
    },
    {
        id: "quark",
        name: "Quark",
        label: "Inside protons",
        value: "< about 10⁻¹⁹ m",
        measure: "No size resolved · constraints below ~10⁻¹⁹ m",
        description: "Quarks are elementary particles in the Standard Model. Experiments have not detected an internal structure or a definite physical edge.",
        note: "The value is an experimental constraint, not a measured quark diameter."
    },
    {
        id: "proton",
        name: "Proton",
        label: "Atomic nucleus",
        value: "Diameter ~1.7 × 10⁻¹⁵ m",
        measure: "Diameter ≈ 1.7 × 10⁻¹⁵ metres (1.7 femtometres)",
        description: "Protons sit in atomic nuclei and are made of quarks bound together by the strong interaction.",
        note: "The proton's measured charge radius is about 0.84 femtometres."
    },
    {
        id: "atom",
        name: "Atom",
        label: "Matter's building block",
        value: "Diameter ~1 × 10⁻¹⁰ m",
        measure: "Typical diameter ≈ 1 × 10⁻¹⁰ metres (0.1 nanometres)",
        description: "Atoms have a tiny nucleus surrounded by an electron cloud. Their size varies by element and by how it is measured.",
        note: "An atom is mostly empty space compared with the size of its nucleus."
    },
    {
        id: "dna",
        name: "DNA molecule",
        label: "Molecular scale",
        value: "Width ~2 × 10⁻⁹ m",
        measure: "Double-helix width ≈ 2 × 10⁻⁹ metres (2 nanometres)",
        description: "A DNA double helix is only a few nanometres wide, yet it stores biological instructions in its sequence.",
        note: "The DNA molecule is much longer than it is wide and is tightly packed inside cells."
    },
    {
        id: "human",
        name: "Human",
        label: "Everyday scale",
        value: "Height ~1.7 m",
        measure: "Typical adult height ≈ 1.7 metres",
        description: "A human-scale reference makes the jump from molecules to the world around us easier to picture.",
        note: "Human height varies; 1.7 metres is a convenient approximate comparison."
    },
    {
        id: "earth",
        name: "Earth",
        label: "Our home world",
        value: "Diameter 12,742 km",
        measure: "Diameter ≈ 1.2742 × 10⁷ metres (12,742 kilometres)",
        description: "Earth is a rocky planet with a thin atmosphere and liquid water on its surface.",
        note: "12,742 km is Earth's mean diameter; its equatorial diameter is about 12,756 km."
    },
    {
        id: "moon-distance",
        name: "Earth to Moon",
        label: "A nearby space distance",
        value: "Average distance 384,400 km",
        measure: "Average centre-to-centre distance ≈ 3.844 × 10⁸ metres",
        description: "The Moon's orbit is elliptical, so its distance from Earth changes. This is the average centre-to-centre separation.",
        note: "About 30 Earth diameters fit across this average distance."
    },
    {
        id: "sun",
        name: "The Sun",
        label: "Our star",
        value: "Diameter ~1.39 million km",
        measure: "Diameter ≈ 1.39 × 10⁹ metres (1.39 million kilometres)",
        description: "The Sun is the star at the centre of our planetary system and contains nearly all of its mass.",
        note: "About 109 Earth diameters fit across the Sun."
    },
    {
        id: "au",
        name: "Astronomical Unit",
        label: "Earth–Sun distance",
        value: "1 AU = 149.6 million km",
        measure: "1 AU ≈ 1.496 × 10¹¹ metres",
        description: "An astronomical unit is approximately the average distance between Earth and the Sun.",
        note: "Astronomers use AU to describe distances within planetary systems."
    },
    {
        id: "solar-system",
        name: "Solar System",
        label: "Planetary neighborhood",
        value: "Neptune orbit width ~60 AU",
        measure: "About 9.0 × 10¹² metres across Neptune's orbit",
        description: "At this stop, the Solar System means the region spanning the planets' orbits, out to Neptune.",
        note: "The Solar System extends much farther if you include the distant Oort Cloud; its outer boundary is not sharply defined."
    }
];

const slider = document.getElementById("scale-slider");
const visualStage = document.getElementById("visual-stage");
const mapMarkers = document.getElementById("map-markers");
const scalePicker = document.getElementById("scale-picker");
const journeyCounter = document.getElementById("journey-counter");
const journeyStopTitle = document.getElementById("journey-stop-title");
const journeyProgress = document.getElementById("journey-progress");
const zoomValue = document.getElementById("zoom-value");
const stopLabel = document.getElementById("stop-label");
const stopName = document.getElementById("stop-name");
const stopMeasure = document.getElementById("stop-measure");
const stopDescription = document.getElementById("stop-description");
const scienceNote = document.getElementById("science-note");
const stopHighlight = document.getElementById("stop-highlight");
const worldIndicator = document.getElementById("world-indicator");
const visualPosition = document.getElementById("visual-position");
const mapCurrentLabel = document.getElementById("map-current-label");
const previousButton = document.getElementById("previous-stop");
const nextButton = document.getElementById("next-stop");
const mapPoints = stops.map((_, index) => {
    const radius = 24 + index * 1.5;
    const angle = (index * 137.5 - 90) * Math.PI / 180;
    return [50 + radius * Math.cos(angle), 50 + radius * Math.sin(angle)];
});
const journeyNotes = [
    "No direct evidence for strings currently exists.",
    "Quantum gravity is expected to become important around this theoretical length.",
    "Experiments have found no internal quark structure at current resolution.",
    "Protons are made of quarks bound by the strong force.",
    "An electron cloud defines an atom's typical size.",
    "A DNA double helix is only about two nanometres wide.",
    "A typical adult is roughly one to two metres tall.",
    "Earth gives us a familiar astronomical size reference.",
    "The Moon's average distance is about 30 Earth diameters.",
    "The Sun's diameter is around 109 Earth diameters.",
    "Light crosses one AU in about 8 minutes 20 seconds.",
    "Neptune orbits roughly 30 AU from the Sun."
];
const mapButtons = [];
const pickerButtons = [];

function createMapControls() {
    stops.forEach((stop, index) => {
        const [x, y] = mapPoints[index];
        const marker = document.createElement("button");
        marker.type = "button";
        marker.className = "map-marker";
        marker.style.left = `${x}%`;
        marker.style.top = `${y}%`;
        marker.textContent = String(index + 1).padStart(2, "0");
        marker.setAttribute("aria-label", `Stop ${index + 1}: ${stop.name}, ${stop.value}`);
        marker.setAttribute("aria-pressed", "false");
        marker.addEventListener("click", () => showStop(index));
        mapMarkers.append(marker);
        mapButtons.push(marker);

        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "world-chip";
        chip.textContent = stop.name;
        chip.setAttribute("aria-pressed", "false");
        chip.addEventListener("click", () => showStop(index));
        scalePicker.append(chip);
        pickerButtons.push(chip);
    });
}

function showStop(index) {
    const stop = stops[index];
    if (!stop) return;

    slider.value = String(index);
    slider.setAttribute("aria-valuetext", stop.name);
    visualStage.dataset.scene = stop.id;
    visualStage.dataset.zoom = String(index);
    visualStage.style.setProperty("--ring-scale", String(0.72 + (index / (stops.length - 1)) * 0.3));
    visualPosition.textContent = `${String(index + 1).padStart(2, "0")} / ${String(stops.length).padStart(2, "0")}`;
    mapCurrentLabel.textContent = stop.name.toUpperCase();
    journeyCounter.textContent = `Stop ${index + 1} of ${stops.length}`;
    journeyStopTitle.textContent = stop.name;
    journeyProgress.value = index + 1;
    journeyProgress.setAttribute("aria-valuetext", `Stop ${index + 1} of ${stops.length}: ${stop.name}`);
    zoomValue.textContent = stop.name;
    stopLabel.textContent = stop.label.toUpperCase();
    stopName.textContent = stop.name;
    stopMeasure.textContent = stop.measure;
    stopDescription.textContent = stop.description;
    scienceNote.textContent = stop.note;
    stopHighlight.textContent = journeyNotes[index];
    worldIndicator.dataset.scene = stop.id;
    previousButton.disabled = index === 0;
    nextButton.textContent = index === stops.length - 1 ? "Restart journey" : "Next stop";

    mapButtons.forEach((button, buttonIndex) => {
        button.setAttribute("aria-pressed", String(buttonIndex === index));
    });
    pickerButtons.forEach((button, buttonIndex) => {
        button.setAttribute("aria-pressed", String(buttonIndex === index));
    });
}

slider.max = String(stops.length - 1);
slider.addEventListener("input", () => showStop(Number(slider.value)));
previousButton.addEventListener("click", () => showStop(Number(slider.value) - 1));
nextButton.addEventListener("click", () => {
    const index = Number(slider.value);
    showStop(index === stops.length - 1 ? 0 : index + 1);
});

createMapControls();
showStop(0);
