const earthDiameterKm = 12742;
const lightYearKm = 9.4607e12;
const astronomicalUnitKm = 149597870.7;

const scales = [
    {
        id: "moon",
        name: "The Moon",
        label: "Earth's neighborhood",
        measure: "Diameter · about 3,475 km",
        lengthKm: 3475,
        description: "Earth's natural companion is the first step beyond our home world. Its diameter is about 27% of Earth's.",
        earthRatio: "0.27× Earth's diameter"
    },
    {
        id: "earth",
        name: "Earth",
        label: "Our home world",
        measure: "Diameter · about 12,742 km",
        lengthKm: earthDiameterKm,
        description: "A familiar reference point: one Earth diameter. Use it as a yardstick for the astonishing sizes ahead.",
        earthRatio: "1× Earth's diameter"
    },
    {
        id: "jupiter",
        name: "Jupiter",
        label: "Giant planet",
        measure: "Diameter · about 139,820 km",
        lengthKm: 139820,
        description: "The largest planet in our Solar System is roughly eleven Earth diameters across.",
        earthRatio: "11× Earth's diameter"
    },
    {
        id: "sun",
        name: "The Sun",
        label: "Our star",
        measure: "Diameter · about 1.39 million km",
        lengthKm: 1391000,
        description: "The Sun's diameter is about 109 times Earth's. It contains nearly all the mass in the Solar System.",
        earthRatio: "109× Earth's diameter"
    },
    {
        id: "solar-system",
        name: "The Solar System",
        label: "Planetary neighborhood",
        measure: "Neptune's orbital diameter · about 60 AU",
        lengthKm: 60 * astronomicalUnitKm,
        description: "At this stop, the scale is the approximate width of Neptune's orbit. The Solar System's outer boundary depends on what you count.",
        earthRatio: "About 700,000× Earth's diameter"
    },
    {
        id: "alpha-centauri",
        name: "Alpha Centauri",
        label: "Across interstellar space",
        measure: "Distance from the Sun · about 4.37 light-years",
        lengthKm: 4.37 * lightYearKm,
        description: "The Alpha Centauri star system is our nearest stellar neighbor. Even light takes more than four years to cross the distance.",
        earthRatio: "About 3.2 billion× Earth's diameter"
    },
    {
        id: "milky-way",
        name: "The Milky Way",
        label: "Our galaxy",
        measure: "Disk diameter · roughly 100,000 light-years",
        lengthKm: 100000 * lightYearKm,
        description: "Our galaxy is a vast collection of stars, gas, dust, and dark matter. Estimates of its full extent vary by definition.",
        earthRatio: "About 7.4 × 10¹³× Earth's diameter"
    },
    {
        id: "observable-universe",
        name: "The Observable Universe",
        label: "The largest view",
        measure: "Diameter · roughly 93 billion light-years",
        lengthKm: 93e9 * lightYearKm,
        description: "The observable universe is the region whose light has had time to reach us. The entire universe may extend much farther.",
        earthRatio: "About 6.9 × 10¹⁹× Earth's diameter"
    }
];

const slider = document.getElementById("scale-slider");
const scene = document.getElementById("cosmic-scene");
const stopLabel = document.getElementById("stop-label");
const scaleName = document.getElementById("scale-name");
const scaleMeasure = document.getElementById("scale-measure");
const scaleDescription = document.getElementById("scale-description");
const earthRatio = document.getElementById("earth-ratio");
const sceneCoordinate = document.getElementById("scene-coordinate");
const previousButton = document.getElementById("previous-stop");
const nextButton = document.getElementById("next-stop");
const compareFirst = document.getElementById("compare-first");
const compareSecond = document.getElementById("compare-second");
const compareResult = document.getElementById("compare-result");

function formatRatio(value) {
    if (value >= 1e6) {
        return value.toExponential(2).replace("e+", " × 10^");
    }
    return new Intl.NumberFormat(undefined, { maximumSignificantDigits: 3 }).format(value);
}

function updateComparison() {
    const first = scales[Number(compareFirst.value)];
    const second = scales[Number(compareSecond.value)];

    if (!first || !second) {
        compareResult.textContent = "Choose two scales to compare.";
        return;
    }

    if (first.id === second.id) {
        compareResult.textContent = "Choose two different scales to see how they compare.";
        return;
    }

    const ratio = second.lengthKm / first.lengthKm;
    if (ratio > 1) {
        compareResult.textContent = `${second.name} is about ${formatRatio(ratio)} times the length of ${first.name}.`;
    } else {
        compareResult.textContent = `${first.name} is about ${formatRatio(1 / ratio)} times the length of ${second.name}.`;
    }
}

function populateComparisonChoices() {
    scales.forEach((scale, index) => {
        const firstOption = new Option(scale.name, String(index));
        const secondOption = new Option(scale.name, String(index));
        compareFirst.add(firstOption);
        compareSecond.add(secondOption);
    });

    compareFirst.value = "0";
    compareSecond.value = "1";
}

function showScale(index) {
    const scale = scales[index];
    if (!scale) return;

    slider.value = String(index);
    slider.setAttribute("aria-valuetext", scale.name);
    scene.dataset.scene = scale.id;
    sceneCoordinate.textContent = `${String(index + 1).padStart(2, "0")} / ${String(scales.length).padStart(2, "0")}`;
    stopLabel.textContent = `STOP ${String(index + 1).padStart(2, "0")} · ${scale.label.toUpperCase()}`;
    scaleName.textContent = scale.name;
    scaleMeasure.textContent = scale.measure;
    scaleDescription.textContent = scale.description;
    earthRatio.textContent = scale.earthRatio;
    previousButton.disabled = index === 0;
    nextButton.disabled = index === scales.length - 1;
    compareFirst.value = String(index);
    updateComparison();
}

slider.addEventListener("input", () => showScale(Number(slider.value)));
previousButton.addEventListener("click", () => showScale(Number(slider.value) - 1));
nextButton.addEventListener("click", () => showScale(Number(slider.value) + 1));
compareFirst.addEventListener("change", updateComparison);
compareSecond.addEventListener("change", updateComparison);

populateComparisonChoices();
showScale(0);
updateComparison();
