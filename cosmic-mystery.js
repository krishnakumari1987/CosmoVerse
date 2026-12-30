(() => {
    const storageKey = "cosmoverse.cosmicMystery.solved.v1";
    const cases = [
        {
            id: "olbers",
            category: "Light and the universe",
            title: "Why is the night sky dark?",
            question: "If stars fill an infinite, eternal universe, why doesn't every direction in the night sky end at a star?",
            lesson: "olbers-paradox.html",
            clues: [
                { title: "The night sky is mostly dark", detail: "Away from the Sun and bright objects, the sky is dark to our eyes.", label: "Observed" },
                { title: "The universe has a finite history", detail: "The universe is about 13.8 billion years old, so light from beyond our cosmic horizon has not reached us.", label: "Strongly supported" },
                { title: "Space expands", detail: "Expansion stretches traveling light to longer wavelengths, carrying much ancient radiation outside the visible band.", label: "Strongly supported" },
                { title: "Dust absorbs and re-emits energy", detail: "Dust can block visible light locally, but it heats up and re-radiates; dust alone cannot keep an eternal sky dark.", label: "Observed" }
            ],
            answers: [
                "The universe's finite age and expansion limit the visible starlight we receive.",
                "Interstellar dust permanently absorbs all distant starlight.",
                "Stars do not produce visible light."
            ],
            correct: 0,
            explanation: "The real universe is not static and infinitely old. Its finite age limits how far light has traveled, and cosmic expansion stretches light to longer wavelengths. Dust alone cannot resolve the paradox."
        },
        {
            id: "hubble",
            category: "Cosmic expansion",
            title: "Why do expansion measurements disagree?",
            question: "Why do nearby-universe measurements of H₀ differ from values inferred from the early universe?",
            lesson: "Hubble Tension.html",
            clues: [
                { title: "Nearby distances use a distance ladder", detail: "Cepheid stars calibrate Type Ia supernovae, which help measure distances to farther galaxies.", label: "Observed" },
                { title: "The early universe supplies another ruler", detail: "The cosmic microwave background is interpreted through a cosmological model to infer today's expansion rate.", label: "Inferred" },
                { title: "The inferred values do not match", detail: "The two approaches have repeatedly produced values that differ more than their stated uncertainties would suggest.", label: "Observed" },
                { title: "Each method has assumptions", detail: "Calibration systematics could shift a result; new physics could also change the expansion history. Neither explanation is confirmed.", label: "Hypothesis" }
            ],
            answers: [
                "The disagreement is real in the measurements, but its cause—systematics or missing physics—is unresolved.",
                "The universe stopped expanding after the CMB was emitted.",
                "H₀ measures how quickly individual galaxies move through space."
            ],
            correct: 0,
            explanation: "The tension is a disagreement between independent ways of estimating the same present-day expansion rate. It may point to underestimated measurement effects or incomplete cosmology, but there is no confirmed solution yet."
        },
        {
            id: "young-sun",
            category: "Early Earth climate",
            title: "How did early Earth stay warm?",
            question: "If the young Sun was dimmer, why do ancient rocks indicate that early Earth had liquid water?",
            lesson: "Faint%20Young%20Sun%20Paradox.html",
            clues: [
                { title: "The young Sun was less luminous", detail: "Stellar evolution models indicate that the Sun emitted substantially less energy early in Earth's history.", label: "Inferred" },
                { title: "Early rocks record water", detail: "Ancient minerals and sedimentary evidence point to liquid water and water-rock interactions on early Earth.", label: "Observed" },
                { title: "Greenhouse gases trap heat", detail: "Carbon dioxide and methane can reduce heat loss to space and warm a planet's surface.", label: "Strongly supported" },
                { title: "The ancient atmosphere is uncertain", detail: "Scientists are still reconstructing past gas levels, clouds, land, oceans, and climate feedbacks.", label: "Hypothesis" }
            ],
            answers: [
                "Greenhouse warming and other climate factors likely compensated for weaker sunlight, but the exact mix is debated.",
                "The young Sun was brighter than it is today.",
                "Liquid water proves early Earth had no atmosphere."
            ],
            correct: 0,
            explanation: "A stronger greenhouse effect is a leading part of the solution, potentially combined with clouds, surface reflectivity, and other climate feedbacks. The precise conditions of early Earth remain under investigation."
        },
        {
            id: "black-hole-information",
            category: "Quantum gravity",
            title: "Does a black hole erase information?",
            question: "If a black hole evaporates through Hawking radiation, can quantum information about what fell in survive?",
            lesson: "black-hole-information-paradox.html",
            clues: [
                { title: "Quantum theory preserves information", detail: "Standard quantum evolution allows information to become scrambled, but not simply disappear.", label: "Strongly supported" },
                { title: "Hawking radiation is predicted", detail: "Quantum field calculations predict black holes emit thermal radiation and can slowly lose mass.", label: "Hypothesis" },
                { title: "Thermal radiation seems featureless", detail: "If radiation carries no correlations with the infalling matter, complete evaporation appears to destroy information.", label: "Inferred" },
                { title: "New calculations recover a Page curve", detail: "Holography and island calculations reproduce information-preserving behaviour in important theoretical models.", label: "Strongly supported" }
            ],
            answers: [
                "Current theory strongly supports information preservation, though the detailed mechanism for real black holes remains open.",
                "Scientists have directly observed information escaping an astrophysical black hole.",
                "Quantum theory says information is always destroyed by gravity."
            ],
            correct: 0,
            explanation: "Modern theoretical calculations support information preservation, but Hawking radiation from astrophysical black holes has not been detected and the full microscopic account remains an active research topic."
        },
        {
            id: "cosmic-rays",
            category: "Extreme particles",
            title: "Where do the most energetic cosmic rays come from?",
            question: "What can accelerate particles to extreme energies, and how can they reach Earth without losing too much energy?",
            lesson: "Cosmic%20Ray%20Paradox.html",
            clues: [
                { title: "Cosmic rays are particles", detail: "Most are protons or atomic nuclei, not light rays. Their collisions in Earth's atmosphere create detectable air showers.", label: "Observed" },
                { title: "Some arrive with extraordinary energy", detail: "Rare ultra-high-energy events exceed the energies reached by human-made particle accelerators.", label: "Observed" },
                { title: "Background light limits their journey", detail: "At the highest energies, interactions with cosmic background radiation can drain energy from distant particles.", label: "Strongly supported" },
                { title: "Sources are not uniquely identified", detail: "Nearby accelerators, particle composition, magnetic fields, and measurement uncertainties all affect the interpretation.", label: "Hypothesis" }
            ],
            answers: [
                "Several powerful nearby sources may contribute, but the exact sources and particle mix remain uncertain.",
                "All ultra-high-energy cosmic rays are known to come from the Sun.",
                "The energy measurements prove that relativity is wrong."
            ],
            correct: 0,
            explanation: "Astrophysical accelerators are the leading explanation, but identifying the sources is difficult because magnetic fields bend charged particles and the highest-energy events are rare. The observations do not by themselves prove new physics."
        }
    ];

    const caseList = document.getElementById("case-list");
    const recordList = document.getElementById("record-list");
    const recordEmpty = document.getElementById("record-empty");
    const caseProgress = document.getElementById("case-progress");
    const caseNumber = document.getElementById("case-number");
    const caseTitle = document.getElementById("case-title");
    const caseStatus = document.getElementById("case-status");
    const caseQuestion = document.getElementById("case-question");
    const evidenceCount = document.getElementById("evidence-count");
    const evidenceList = document.getElementById("evidence-list");
    const evidenceHint = document.getElementById("evidence-hint");
    const revealButton = document.getElementById("reveal-button");
    const decision = document.getElementById("decision");
    const answerList = document.getElementById("answer-list");
    const feedback = document.getElementById("feedback");
    const verdict = document.getElementById("verdict");
    const verdictCopy = document.getElementById("verdict-copy");
    const lessonLink = document.getElementById("lesson-link");
    const storageNote = document.getElementById("storage-note");

    let activeIndex = 0;
    let revealedCount = 0;
    let solvedCases = new Set();
    let storageAvailable = true;

    try {
        const saved = window.localStorage.getItem(storageKey);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (!Array.isArray(parsed)) {
                throw new TypeError("Saved mystery progress must be a list of case IDs.");
            }
            solvedCases = new Set(parsed.filter(id => cases.some(caseFile => caseFile.id === id)));
        }
    } catch (error) {
        storageAvailable = false;
        storageNote.textContent = "Progress could not be loaded or saved in this browser, but you can still investigate every case.";
        console.error("Could not load Cosmic Mystery progress.", error);
    }

    function saveProgress() {
        if (!storageAvailable) return;
        try {
            window.localStorage.setItem(storageKey, JSON.stringify(Array.from(solvedCases)));
        } catch (error) {
            storageAvailable = false;
            storageNote.textContent = "Your case is solved, but this browser could not save progress.";
            console.error("Could not save Cosmic Mystery progress.", error);
        }
    }

    function updateProgress() {
        caseProgress.textContent = `${solvedCases.size} / ${cases.length} cases solved`;
        recordList.replaceChildren();
        recordEmpty.hidden = solvedCases.size > 0;
        cases.forEach((caseFile, index) => {
            if (!solvedCases.has(caseFile.id)) return;
            const item = document.createElement("li");
            const button = document.createElement("button");
            button.type = "button";
            button.className = "record-entry";
            button.textContent = `${String(index + 1).padStart(2, "0")} · ${caseFile.title}`;
            button.addEventListener("click", () => {
                activeIndex = index;
                renderCase();
                document.querySelector(".investigation").scrollIntoView({ behavior: "smooth", block: "start" });
            });
            item.append(button);
            recordList.append(item);
        });
        caseList.querySelectorAll(".case-choice").forEach((button, index) => {
            const solved = solvedCases.has(cases[index].id);
            button.setAttribute("aria-pressed", String(index === activeIndex));
            const status = button.querySelector("small");
            status.textContent = solved ? "CASE SOLVED ✓" : "CASE OPEN";
            status.classList.toggle("solved-label", solved);
        });
    }

    function showClue(clue, index) {
        const item = document.createElement("li");
        item.className = "evidence-clue";

        const number = document.createElement("span");
        number.className = "clue-index";
        number.textContent = String(index + 1).padStart(2, "0");

        const content = document.createElement("div");
        const heading = document.createElement("h4");
        heading.textContent = clue.title;
        const detail = document.createElement("p");
        detail.textContent = clue.detail;
        const label = document.createElement("span");
        const labelClass = {
            "Observed": "observed",
            "Strongly supported": "supported",
            "Inferred": "inferred",
            "Hypothesis": "hypothesis"
        }[clue.label];
        label.className = `evidence-label ${labelClass}`;
        label.textContent = clue.label;
        content.append(heading, detail, label);
        item.append(number, content);
        evidenceList.append(item);
    }

    function revealNextClue() {
        const activeCase = cases[activeIndex];
        if (revealedCount >= activeCase.clues.length) return;
        showClue(activeCase.clues[revealedCount], revealedCount);
        revealedCount += 1;
        evidenceCount.textContent = `${revealedCount} / ${activeCase.clues.length} clues`;
        if (revealedCount === activeCase.clues.length) {
            evidenceHint.textContent = "All clues reviewed. Make your best evidence-based call.";
            revealButton.hidden = true;
            showDecision(activeCase);
        } else {
            evidenceHint.textContent = "Keep going—another clue is ready.";
            revealButton.textContent = "Reveal next clue";
        }
    }

    function showVerdict(activeCase) {
        verdictCopy.textContent = activeCase.explanation;
        lessonLink.href = activeCase.lesson;
        verdict.hidden = false;
        caseStatus.textContent = "CASE SOLVED";
        caseStatus.classList.add("solved");
    }

    function chooseAnswer(activeCase, selectedIndex, button) {
        const buttons = answerList.querySelectorAll(".answer-button");
        if (solvedCases.has(activeCase.id)) return;
        if (selectedIndex === activeCase.correct) {
            solvedCases.add(activeCase.id);
            saveProgress();
            button.classList.add("is-correct");
            buttons.forEach(answerButton => { answerButton.disabled = true; });
            feedback.textContent = "Good call. Your conclusion fits the evidence. Case solved!";
            feedback.className = "feedback is-correct";
            updateProgress();
            showVerdict(activeCase);
            return;
        }
        button.classList.add("is-incorrect");
        feedback.textContent = "That conclusion does not fit all the clues. Reconsider what was measured and what is still uncertain, then try again.";
        feedback.className = "feedback is-incorrect";
    }

    function showDecision(activeCase) {
        decision.hidden = false;
        answerList.replaceChildren();
        feedback.textContent = "";
        feedback.className = "feedback";
        activeCase.answers.forEach((answer, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "answer-button";
            button.textContent = answer;
            button.addEventListener("click", () => chooseAnswer(activeCase, index, button));
            answerList.append(button);
        });
        if (solvedCases.has(activeCase.id)) {
            answerList.querySelectorAll("button").forEach(button => { button.disabled = true; });
            answerList.children[activeCase.correct].classList.add("is-correct");
            feedback.textContent = "You have solved this case before. Review the evidence and verdict below.";
            feedback.className = "feedback is-correct";
            showVerdict(activeCase);
        }
    }

    function renderCase() {
        const activeCase = cases[activeIndex];
        const solved = solvedCases.has(activeCase.id);
        caseNumber.textContent = `CASE ${String(activeIndex + 1).padStart(2, "0")} · ${activeCase.category}`;
        caseTitle.textContent = activeCase.title;
        caseQuestion.textContent = activeCase.question;
        caseStatus.textContent = solved ? "CASE SOLVED" : "OPEN CASE";
        caseStatus.classList.toggle("solved", solved);
        evidenceList.replaceChildren();
        decision.hidden = true;
        verdict.hidden = true;
        revealButton.hidden = false;
        revealButton.disabled = false;
        revealButton.textContent = "Reveal first clue";
        evidenceHint.textContent = "Read each clue before making your call.";
        feedback.textContent = "";
        revealedCount = 0;

        if (solved) {
            revealedCount = activeCase.clues.length;
            activeCase.clues.forEach(showClue);
            evidenceCount.textContent = `${revealedCount} / ${activeCase.clues.length} clues`;
            evidenceHint.textContent = "All clues reviewed. Your solved case is ready to revisit.";
            revealButton.hidden = true;
            showDecision(activeCase);
        } else {
            evidenceCount.textContent = `0 / ${activeCase.clues.length} clues`;
        }

        updateProgress();
    }

    cases.forEach((caseFile, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "case-choice";
        button.setAttribute("aria-pressed", String(index === activeIndex));

        const category = document.createElement("span");
        category.textContent = `File ${String(index + 1).padStart(2, "0")} · ${caseFile.category}`;
        const title = document.createElement("strong");
        title.textContent = caseFile.title;
        const status = document.createElement("small");
        status.textContent = "CASE OPEN";
        button.append(category, title, status);
        button.addEventListener("click", () => {
            activeIndex = index;
            renderCase();
        });
        caseList.append(button);
    });

    revealButton.addEventListener("click", revealNextClue);
    renderCase();
})();
