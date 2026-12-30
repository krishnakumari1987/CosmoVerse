const filters = document.querySelectorAll("[data-filter]");
const caseCards = document.querySelectorAll(".case-card");
const briefCount = document.getElementById("brief-count");
const briefProgress = document.getElementById("brief-progress");
const briefContext = document.getElementById("brief-context");
const briefTitle = document.getElementById("brief-title");
const briefQuestion = document.getElementById("brief-question");
const answerList = document.getElementById("answer-list");
const briefFeedback = document.getElementById("brief-feedback");
const nextBriefButton = document.getElementById("next-brief");
const restartBriefsButton = document.getElementById("restart-briefs");
const completionMessage = document.getElementById("completion-message");

const evidenceLabels = [
    { id: "observed", name: "Observed" },
    { id: "supported", name: "Strongly supported" },
    { id: "inferred", name: "Inferred" },
    { id: "hypothesis", name: "Hypothesis" }
];

const briefs = [
    {
        id: "microwave-background",
        title: "Map the cosmic afterglow",
        context: "Brief 1 · Early-universe observations",
        claim: "Microwave instruments measure a near-uniform signal across the sky, with small temperature variations.",
        label: "observed",
        explanation: "The microwave signal and its temperature pattern are recorded directly by instruments."
    },
    {
        id: "cosmic-expansion",
        title: "Trace the universe's expansion",
        context: "Brief 2 · Galaxy distances",
        claim: "Redshifts, distance measurements, and other independent observations support a universe that expands over time.",
        label: "supported",
        explanation: "The expansion model is supported by several independent observations, although individual measurements still have uncertainties."
    },
    {
        id: "dark-matter",
        title: "Follow the missing gravity",
        context: "Brief 3 · Galaxy dynamics",
        claim: "Galaxy rotation and gravitational lensing suggest extra gravitational influence beyond visible matter, but its particle source is unknown.",
        label: "inferred",
        explanation: "The gravitational effects are measured, while dark matter is inferred as a way to explain them; its nature is still unknown."
    },
    {
        id: "cosmic-inflation",
        title: "Test an early-universe idea",
        context: "Brief 4 · Inflation",
        claim: "A rapid early expansion may explain some large-scale features, but inflation itself and its mechanism have not been directly confirmed.",
        label: "hypothesis",
        explanation: "Inflation is an influential hypothesis that fits some observations, but it has not been directly confirmed."
    }
];

let activeFilter = "all";
let currentBriefIndex = 0;
const completedBriefs = new Set();

filters.forEach(button => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;
        filters.forEach(filterButton => {
            const isActive = filterButton === button;
            filterButton.classList.toggle("active", isActive);
            filterButton.setAttribute("aria-pressed", String(isActive));
        });
        caseCards.forEach(card => {
            card.hidden = activeFilter !== "all" && card.dataset.label !== activeFilter;
        });
    });
});

function updateBriefProgress() {
    briefProgress.max = briefs.length;
    briefProgress.value = completedBriefs.size;
    briefProgress.setAttribute(
        "aria-valuetext",
        `${completedBriefs.size} of ${briefs.length} briefs completed`
    );
    completionMessage.hidden = completedBriefs.size !== briefs.length;
}

function renderBrief() {
    const brief = briefs[currentBriefIndex];
    const isComplete = completedBriefs.has(brief.id);

    briefCount.textContent = `Brief ${currentBriefIndex + 1} of ${briefs.length}`;
    briefContext.textContent = brief.context;
    briefTitle.textContent = brief.title;
    briefQuestion.textContent = brief.claim;
    briefFeedback.textContent = isComplete ? brief.explanation : "Choose the label that best describes the claim.";
    briefFeedback.className = isComplete ? "brief-feedback correct" : "brief-feedback";
    answerList.replaceChildren();

    evidenceLabels.forEach(label => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-button";
        button.textContent = label.name;
        button.disabled = isComplete;
        button.addEventListener("click", () => chooseLabel(label.id));
        answerList.append(button);
    });

    nextBriefButton.disabled = !isComplete || currentBriefIndex === briefs.length - 1;
    nextBriefButton.textContent = currentBriefIndex === briefs.length - 1 ? "Briefs complete" : "Next brief";
    updateBriefProgress();
}

function chooseLabel(selectedLabel) {
    const brief = briefs[currentBriefIndex];
    if (completedBriefs.has(brief.id)) return;

    if (selectedLabel === brief.label) {
        completedBriefs.add(brief.id);
        briefFeedback.textContent = brief.explanation;
        briefFeedback.className = "brief-feedback correct";
        answerList.querySelectorAll("button").forEach(button => {
            button.disabled = true;
        });
        nextBriefButton.disabled = currentBriefIndex === briefs.length - 1;
        updateBriefProgress();
        return;
    }

    const answer = evidenceLabels.find(label => label.id === brief.label);
    briefFeedback.textContent = `Not quite. The best label is ${answer.name.toLowerCase()}. Re-read the claim and try another case.`;
    briefFeedback.className = "brief-feedback try-again";
}

nextBriefButton.addEventListener("click", () => {
    if (!completedBriefs.has(briefs[currentBriefIndex].id) || currentBriefIndex === briefs.length - 1) return;
    currentBriefIndex += 1;
    renderBrief();
});

const trailCases = {
        hawking: {
            href: "Hawking%20Radiation.html",
            link: "Open the Hawking Radiation lesson →",
            steps: [
                {
                    phase: "Signal · What is measured?",
                    status: "Observed",
                    title: "We can find black holes—but not their Hawking glow.",
                    copy: "Stellar orbits, gravitational waves, and horizon-scale images provide strong evidence for astrophysical black holes. None of these observations has directly detected Hawking radiation."
                },
                {
                    phase: "Model · What explains the signal?",
                    status: "Theoretical prediction",
                    title: "Quantum fields near a horizon predict a faint thermal flux.",
                    copy: "Quantum field theory on curved spacetime predicts that a black hole has a temperature inversely related to its mass. For a black hole with the Sun's mass, the predicted temperature is only about 6 × 10⁻⁸ K."
                },
                {
                    phase: "Frontier · What remains unknown?",
                    status: "Open question",
                    title: "Can the radiation be detected—and where does the information go?",
                    copy: "No astrophysical Hawking radiation has been directly observed. Its faintness makes detection difficult, while the information paradox asks how quantum information is encoded in radiation as a black hole evaporates."
                }
            ]
        },
        "dark-matter": {
            href: "The Lambda_CDM Model.html",
            link: "Explore the Lambda-CDM model →",
            steps: [
                {
                    phase: "Signal · What is measured?",
                    status: "Observed",
                    title: "Galaxies rotate and bend background light.",
                    copy: "Astronomers measure galaxy motions and gravitational lensing. In many systems, the gravitational effects are larger than visible matter alone appears to explain."
                },
                {
                    phase: "Model · What explains the signal?",
                    status: "Strongly supported framework",
                    title: "An unseen gravitating component explains many observations.",
                    copy: "Dark matter is a successful part of the standard cosmological model and helps explain evidence across galaxies, clusters, lensing, and the cosmic microwave background. The inference is gravitational; it is not a direct image of dark-matter particles."
                },
                {
                    phase: "Frontier · What remains unknown?",
                    status: "Open question",
                    title: "What is dark matter made of?",
                    copy: "No dark-matter particle has been confirmed. Experiments continue to test candidate particles and other explanations for the gravitational evidence."
                }
            ]
        },
        expansion: {
            href: "Hubble Tension.html",
            link: "Explore measurements of cosmic expansion →",
            steps: [
                {
                    phase: "Signal · What is measured?",
                    status: "Observed",
                    title: "Light from distant galaxies is redshifted.",
                    copy: "Astronomers measure galaxy spectra, distances, and the cosmic microwave background. Together these observations trace how the universe has changed over time."
                },
                {
                    phase: "Model · What explains the signal?",
                    status: "Strongly supported",
                    title: "An expanding-universe model connects many independent clues.",
                    copy: "The relationship between distance and redshift, the cosmic microwave background, and other observations fit a universe whose large-scale expansion changes with time."
                },
                {
                    phase: "Frontier · What remains unknown?",
                    status: "Open question",
                    title: "The expansion history still holds puzzles.",
                    copy: "The physical nature of dark energy remains unknown, and early- and late-universe measurements of the expansion rate do not agree as simply as the standard model predicts."
                }
            ]
        },
        "early-universe": {
            href: "Big Bang Theory.html",
            link: "Explore the Big Bang model →",
            steps: [
                {
                    phase: "Signal · What is measured?",
                    status: "Observed",
                    title: "The sky is filled with a faint microwave afterglow.",
                    copy: "Space missions measure the cosmic microwave background: radiation released when the young universe became transparent, now stretched to microwave wavelengths by cosmic expansion."
                },
                {
                    phase: "Model · What explains the signal?",
                    status: "Strongly supported",
                    title: "A hot, dense early universe explains several independent clues.",
                    copy: "The microwave background, the abundance of light elements, and the expansion of galaxies fit the hot Big Bang model. The Big Bang describes the universe expanding from an early hot, dense state—not an explosion into pre-existing empty space."
                },
                {
                    phase: "Frontier · What remains unknown?",
                    status: "Open question",
                    title: "How far back can our tested account reach?",
                    copy: "The hot Big Bang model describes the universe's early evolution, but it does not yet explain the ultimate origin of the universe. The earliest moments and the mechanism of any proposed inflation remain active research questions."
                }
            ]
        },
        exoplanets: {
            href: "Exo-Planets.html",
            link: "Explore exoplanets →",
            steps: [
                {
                    phase: "Signal · What is measured?",
                    status: "Observed",
                    title: "Some stars dim periodically or wobble slightly.",
                    copy: "Sensitive telescopes record repeated dips in starlight during transits and tiny shifts in stellar spectra caused by motion toward or away from us."
                },
                {
                    phase: "Model · What explains the signal?",
                    status: "Strongly supported",
                    title: "Planetary orbits explain repeating transit and wobble patterns.",
                    copy: "When a planet crosses its star, it blocks a small fraction of the light. A planet's gravity also moves its star around a shared center of mass. Repeated signals let astronomers infer a planet's orbit and estimate properties such as its size or mass."
                },
                {
                    phase: "Frontier · What remains unknown?",
                    status: "Open question",
                    title: "Could distant worlds host life?",
                    copy: "Atmospheres can be studied in some systems, but detecting a planet does not establish that it is habitable or inhabited. The prevalence of life beyond Earth remains unknown."
                }
            ]
        },
        "gravitational-waves": {
            href: "Black Hole.html",
            link: "Explore black holes →",
            steps: [
                {
                    phase: "Signal · What is measured?",
                    status: "Observed",
                    title: "Detectors record passing ripples in spacetime.",
                    copy: "Laser interferometers measure tiny changes in the distance between mirrors. Some signals have the characteristic changing frequency and amplitude of compact objects spiralling together and merging."
                },
                {
                    phase: "Model · What explains the signal?",
                    status: "Strongly supported",
                    title: "General relativity predicts the waveform of a merger.",
                    copy: "Relativity predicts how orbiting masses radiate gravitational waves and how the signal changes through inspiral, merger, and ringdown. Observed signals match models for systems such as merging black holes and neutron stars."
                },
                {
                    phase: "Frontier · What remains unknown?",
                    status: "Open question",
                    title: "What can the next generation of detections reveal?",
                    copy: "More observations can sharpen our picture of compact objects, neutron-star matter, and the population of black holes. Gravitational-wave measurements also have not yet answered how quantum gravity behaves near a horizon."
                }
            ]
        }
    };

const trailStorageKey = "cosmoEvidenceTrailProgress";
const trailProgress = JSON.parse(localStorage.getItem(trailStorageKey) || "{}");
const trailCaseButtons = document.querySelectorAll("[data-trail]");
const trailStepButtons = document.querySelectorAll("[data-trail-step]");
const trailProgressElement = document.getElementById("trail-progress");
const trailRecord = document.getElementById("trail-record");
const trailPhase = document.getElementById("trail-phase");
const trailStatus = document.getElementById("trail-status");
const trailTitle = document.getElementById("trail-title");
const trailCopy = document.getElementById("trail-copy");
const trailReference = document.getElementById("trail-reference");
const trailFeedback = document.getElementById("trail-feedback");
const trailNextButton = document.getElementById("trail-next");
const instrumentDescription = document.getElementById("instrument-description");
const instrumentViews = document.querySelectorAll("[data-instrument-view]");
const instrumentControls = document.querySelectorAll("[data-instrument-control]");
const instrumentDescriptions = {
    hawking: "A black-hole temperature is a theoretical prediction, not a detected signal. Compare it with the microwave background the instrument would have to distinguish it from.",
    "dark-matter": "A telescope records distorted background-galaxy light. Astronomers use the shape of that lensing to infer the total mass along the line of sight.",
    expansion: "A spectrograph separates starlight into wavelengths. The slider moves a familiar spectral line to show how redshift shifts light toward longer wavelengths.",
    "early-universe": "Microwave observatories map tiny temperature variations across the sky. Adjusting contrast here only changes this schematic display; it is not actual satellite data.",
    exoplanets: "A photometer tracks a star's brightness. A planet crossing the star blocks a small fraction of its light, producing a repeating dip in the light curve.",
    "gravitational-waves": "Laser interferometers compare the lengths of two perpendicular arms. A passing gravitational wave changes their relative lengths; this waveform is illustrative, not a detector recording."
};

let activeTrail = "hawking";
let activeTrailStep = Math.min(trailProgress[activeTrail]?.step || 0, trailCases[activeTrail].steps.length - 1);

function saveTrailProgress() {
    localStorage.setItem(trailStorageKey, JSON.stringify(trailProgress));
}

function updateTrailRecord() {
    const completed = Object.keys(trailCases).filter(id => trailProgress[id]?.complete).length;
    trailRecord.textContent = `${completed} / ${Object.keys(trailCases).length} trails logged`;
}

function updateHawkingInstrument() {
    const massKg = Math.pow(10, 10 + Number(document.getElementById("hawking-mass").value));
    const temperature = 1.227e23 / massKg;
    const minLogTemperature = -8;
    const maxLogTemperature = 13;
    const markerPosition = Math.max(0, Math.min(100,
        ((Math.log10(temperature) - minLogTemperature) / (maxLogTemperature - minLogTemperature)) * 100
    ));

    document.getElementById("hawking-marker").style.left = `${markerPosition}%`;
    document.getElementById("hawking-readout").textContent =
        `Mass ${massKg.toExponential(2)} kg · predicted temperature ${temperature.toExponential(2)} K`;
}

function updateLensingInstrument() {
    const strength = Number(document.getElementById("lens-strength").value);
    const bend = 10 + strength * 0.55;

    document.getElementById("lens-arc-top").setAttribute("d", `M75 47 Q220 ${85 - bend} 365 47`);
    document.getElementById("lens-arc-bottom").setAttribute("d", `M75 123 Q220 ${85 + bend} 365 123`);
    document.getElementById("lens-readout").textContent =
        `${strength < 34 ? "Weak" : strength < 67 ? "Medium" : "Strong"} lens · schematic only`;
}

function updateRedshiftInstrument() {
    const redshift = Number(document.getElementById("redshift-slider").value);
    const restWavelength = 656.28;
    const observedWavelength = restWavelength * (1 + redshift);
    const markerPosition = 35 + ((observedWavelength - 380) / (750 - 380)) * 370;
    const marker = document.getElementById("redshift-marker");

    marker.setAttribute("x1", String(markerPosition));
    marker.setAttribute("x2", String(markerPosition));
    document.getElementById("redshift-readout").textContent =
        `z = ${redshift.toFixed(3)} · line observed at ${observedWavelength.toFixed(0)} nm`;
}

function updateCmbInstrument() {
    const contrast = Number(document.getElementById("cmb-contrast").value);
    document.querySelectorAll("#cmb-sky span").forEach((patch, index) => {
        patch.style.opacity = String(Math.min(1, 0.08 + contrast * 0.075 + (index % 3) * 0.025));
    });
    document.getElementById("cmb-readout").textContent = `${contrast}× display contrast · schematic only`;
}

function updateTransitInstrument() {
    const radiusRatio = Number(document.getElementById("transit-ratio").value);
    const depthPercent = radiusRatio * radiusRatio * 100;
    const dip = Math.min(35, 3 + depthPercent * 13);
    const curve = document.getElementById("transit-curve");
    const midDip = 43 + dip;
    const shoulderDip = 43 + dip * 0.45;

    curve.setAttribute(
        "d",
        `M32 43 H150 C168 43 172 ${shoulderDip} 185 ${midDip} H235 C248 ${midDip} 252 ${shoulderDip} 270 43 H420`
    );
    document.getElementById("transit-readout").textContent =
        `Transit depth ≈ ${depthPercent.toFixed(2)}% · schematic`;
}

function updateWaveInstrument() {
    const amplitude = Number(document.getElementById("wave-amplitude").value);
    const baseline = 96;
    const waveAmplitude = 2 + amplitude * 2;
    const points = [];

    for (let index = 0; index <= 36; index++) {
        const x = 255 + index * 4.5;
        const envelope = Math.sin((index / 36) * Math.PI);
        const cycles = (index / 36) * Math.PI * 8;
        const y = baseline - Math.sin(cycles) * envelope * waveAmplitude;
        points.push(`${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
    }

    document.getElementById("waveform").setAttribute("d", points.join(" "));
    document.getElementById("wave-readout").textContent =
        `Schematic amplitude · ${amplitude} / 10 · not detector data`;
}

function renderInstrument() {
    instrumentViews.forEach(view => {
        view.hidden = view.dataset.instrumentView !== activeTrail;
    });
    instrumentControls.forEach(control => {
        control.hidden = control.dataset.instrumentControl !== activeTrail;
    });
    instrumentDescription.textContent = instrumentDescriptions[activeTrail];
    updateHawkingInstrument();
    updateLensingInstrument();
    updateRedshiftInstrument();
    updateCmbInstrument();
    updateTransitInstrument();
    updateWaveInstrument();
}

function renderTrail() {
    const trail = trailCases[activeTrail];
    const saved = trailProgress[activeTrail] || { step: 0, complete: false };
    const step = trail.steps[activeTrailStep];

    trailCaseButtons.forEach(button => {
        const selected = button.dataset.trail === activeTrail;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    trailStepButtons.forEach((button, index) => {
        const unlocked = index <= saved.step;
        button.disabled = !unlocked;
        button.classList.toggle("active", index === activeTrailStep);
        button.classList.toggle("complete", index < saved.step || saved.complete);
        if (index === activeTrailStep) {
            button.setAttribute("aria-current", "step");
        } else {
            button.removeAttribute("aria-current");
        }
    });

    trailProgressElement.value = activeTrailStep + 1;
    trailProgressElement.setAttribute("aria-valuetext", `Stage ${activeTrailStep + 1} of ${trail.steps.length}`);
    trailPhase.textContent = step.phase;
    trailStatus.textContent = step.status;
    trailStatus.classList.toggle("frontier", activeTrailStep === trail.steps.length - 1);
    trailTitle.textContent = step.title;
    trailCopy.textContent = step.copy;
    trailReference.href = trail.href;
    trailReference.textContent = trail.link;
    renderInstrument();

    const canAdvance = activeTrailStep < trail.steps.length - 1;
    trailNextButton.disabled = !canAdvance && saved.complete;
    trailNextButton.textContent = canAdvance
        ? `Continue to the ${activeTrailStep === 0 ? "model" : "frontier"} →`
        : saved.complete ? "Trail logged ✓" : "Log this trail";
    trailFeedback.textContent = saved.complete
        ? "Trail logged to this browser. Choose another question to continue investigating."
        : "Follow the trail one step at a time.";
    updateTrailRecord();
}

trailCaseButtons.forEach(button => {
    button.addEventListener("click", () => {
        activeTrail = button.dataset.trail;
        activeTrailStep = Math.min(trailProgress[activeTrail]?.step || 0, trailCases[activeTrail].steps.length - 1);
        renderTrail();
    });
});

trailStepButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (button.disabled) return;
        activeTrailStep = Number(button.dataset.trailStep);
        renderTrail();
    });
});

trailNextButton.addEventListener("click", () => {
    const saved = trailProgress[activeTrail] || { step: 0, complete: false };
    if (activeTrailStep < trailCases[activeTrail].steps.length - 1) {
        activeTrailStep++;
        saved.step = Math.max(saved.step, activeTrailStep);
        trailProgress[activeTrail] = saved;
        saveTrailProgress();
        renderTrail();
        return;
    }

    saved.complete = true;
    trailProgress[activeTrail] = saved;
    saveTrailProgress();
    renderTrail();
});

document.getElementById("hawking-mass").addEventListener("input", updateHawkingInstrument);
document.getElementById("lens-strength").addEventListener("input", updateLensingInstrument);
document.getElementById("redshift-slider").addEventListener("input", updateRedshiftInstrument);
document.getElementById("cmb-contrast").addEventListener("input", updateCmbInstrument);
document.getElementById("transit-ratio").addEventListener("input", updateTransitInstrument);
document.getElementById("wave-amplitude").addEventListener("input", updateWaveInstrument);

renderTrail();

restartBriefsButton.addEventListener("click", () => {
    currentBriefIndex = 0;
    completedBriefs.clear();
    renderBrief();
});

renderBrief();
