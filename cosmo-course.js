(function () {
    "document mode";

    const course = [
        ["Home", "Start here", "Meet CosmoVerse and choose a learning path.", "index.html"],
        ["Cosmic basics", "Foundations", "Move outward from fundamental scales to the Solar System.", "cosmic-basics.html"],
        ["Solar system map", "Interactive map", "Explore orbital positions and compare worlds.", "solar-system-map.html"],
        ["The Sun", "Star study", "Learn how our star creates and carries energy.", "Solar System.html"],
        ["Planets", "World survey", "Compare the planets that orbit the Sun.", "Planets.html"],
        ["Moons", "Natural satellites", "Study moons and the roles they play around planets.", "Moons.html"],
        ["Dwarf planets", "Small worlds", "Discover how dwarf planets differ from planets.", "Dwarf Planet.html"],
        ["Asteroids", "Minor bodies", "Track rocky remnants from planetary formation.", "Asteroids.html"],
        ["The Big Bang", "Cosmic origin", "Follow the observable evidence for cosmic expansion.", "Big Bang Theory.html"],
        ["Cosmic inflation", "Early universe", "Explore the rapid expansion proposed for the early universe.", "Cosmic Inflation.html"],
        ["Lambda-CDM", "Cosmic model", "Learn how matter, dark matter, and dark energy shape the universe.", "The Lambda_CDM Model.html"],
        ["Theory of relativity", "Spacetime", "Connect gravity, motion, space, and time.", "Theory Of Reletivity.html"],
        ["Stars", "Stellar physics", "Follow stars from formation through their different endings.", "Stars.html"],
        ["Nebulae", "Cosmic nurseries", "Explore clouds where stars and planetary systems form.", "Nebula.html"],
        ["Exoplanets", "Other worlds", "Learn how distant planets are found and studied.", "Exo-Planets.html"],
        ["Rogue planets", "Dark wanderers", "Investigate worlds that travel without a host star.", "Rogue Planets.html"],
        ["Black holes", "Extreme gravity", "Explore event horizons, accretion disks, and gravitational collapse.", "Black Hole.html"],
        ["Hawking radiation", "Quantum gravity", "Connect black-hole theory with quantum effects.", "Hawking Radiation.html"],
        ["Black hole bomb", "Thought experiment", "Examine amplification and the limits of the idea.", "Black Hole Bomb.html"],
        ["Antimatter", "Particle physics", "Compare matter and antimatter in cosmic processes.", "Antimatter.html"],
        ["Quantum gravity", "Fundamental physics", "Explore approaches to combining gravity and quantum theory.", "Quantum Gravity.html"],
        ["String theory", "Unification", "Investigate a proposed framework for fundamental particles.", "String Theory.html"],
        ["Multiverse", "Beyond observation", "Separate distinct multiverse ideas from direct evidence.", "Multiverse.html"],
        ["Fermi paradox", "The search", "Reason about the possibilities behind extraterrestrial silence.", "Vermi Paradox.html"],
        ["Cosmic ray paradox", "Cosmic particles", "Investigate ultra-high-energy particles and the limits of particle acceleration.", "Cosmic Ray Paradox.html"],
        ["Faint young Sun paradox", "Early climate", "Compare a dim young Sun with evidence for liquid water and early life.", "Faint Young Sun Paradox.html"],
        ["Hubble tension", "Cosmic expansion", "Compare early and late-universe measurements of the expansion rate.", "Hubble Tension.html"],
        ["Olbers' paradox", "The dark sky", "Explore why the universe's night sky is dark despite countless stars.", "olbers-paradox.html"],
        ["Black hole information paradox", "Quantum information", "Examine the conflict between Hawking radiation and quantum information.", "black-hole-information-paradox.html"],
        ["Evidence lab", "Scientific reasoning", "Classify cosmic claims as observed, supported, inferred, or hypothetical.", "cosmic-evidence-lab.html"],
        ["Cosmic scale explorer", "Scale journey", "Travel across cosmic sizes and compare their measurements.", "cosmic-explorer.html"],
        ["Rocket science", "Flight systems", "Connect thrust, propulsion, trajectories, and spacecraft design.", "Rocket Science.html"],
        ["ISRO", "Space agency", "Explore India's national space programme.", "ISRO.html"],
        ["ISRO missions", "Mission archive", "Study selected Indian launch and space missions.", "ISRO Mission.html"],
        ["NASA", "Space agency", "Explore NASA's history and major programmes.", "NASA.html"],
        ["NASA missions", "Mission archive", "Study selected NASA missions across planetary and human spaceflight.", "NASA Mission.html"],
        ["CNSA", "Space agency", "Explore China's civil space programme.", "CNSA.html"],
        ["CNSA missions", "Mission archive", "Study selected Chinese civil space milestones.", "CNSA Mission.html"],
        ["Roscosmos", "Space agency", "Explore the modern Russian space programme and its historical context.", "Roscosmos.html"],
        ["Roscosmos missions", "Mission archive", "Study selected Russian and Soviet-era mission milestones.", "Roscosmos Mission.html"],
        ["Cosmic passport", "Progress", "Review stamps, badges, and your exploration record.", "cosmic-passport.html"]
    ];

    function currentPath() {
        return decodeURIComponent(window.location.pathname.replace(/\\/g, "/")).toLowerCase();
    }

    function lessonIndex() {
        const full = currentPath();
        let exact = course.findIndex(item => {
            const target = item[3].replace(/\\/g, "/").toLowerCase();
            return full === target || full.endsWith("/" + target);
        });

        if (full.includes("/")) exact = course.findIndex(item => item[3].includes("cosmic-basics"));
        if (full.includes("/")) exact = course.findIndex(item => item[3].includes("solar-system-map"));
        if (full.includes("/")) exact = course.findIndex(item => item[3].includes("cosmic-evidence-lab"));
        if (full.includes("/")) exact = course.findIndex(item => item[3].includes("cosmic-explorer"));
        if (full.includes("/")) exact = course.findIndex(item => item[3].includes("cosmic-passport"));
        if (full.includes("/")) exact = course.findIndex(item => item[3].includes("ISRO Mission.html"));
        if (full.includes("/")) exact = course.findIndex(item => item[3].includes("NASA Mission.html"));
        if (full.includes("/")) exact = course.findIndex(item => item[3].includes("CNSA Mission.html"));
        if (full.includes("/")) exact = course.findIndex(item => item[3].includes("Roscosmos Mission.html"));
        return exact;
    }

    function resolveUrl(url) {
        if (!url) return "#";
        const nestedPaths = [
            "/",
            "/",
            "/",
            "/",
            "/",
            "/",
            "/",
            "/",
            "/",
            "/"
        ];
        const prefix = nestedPaths.some(path => currentPath().includes(path)) ? "" : "";
        return new URL(prefix + url, window.location.href).href;
    }

    function createDock() {
        const index = lessonIndex();
        if (index > 0) {
            const quizLink = document.createElement("section");
            quizLink.className = "course-quiz-link";
            quizLink.innerHTML =
                '<div>' +
                    '<span class="course-quiz-kicker">Lesson complete?</span>' +
                    '<h2>Check what you learned</h2>' +
                    '<p>Take a short quiz about ' + course[index][0] + '.</p>' +
                '</div>' +
                '<a class="course-quiz-button" href="' +
                    resolveUrl("quizzes.html?lesson=" + encodeURIComponent(course[index][3])) +
                '">Take this lesson’s quiz <span aria-hidden="true">→</span></a>';

            document.body.appendChild(quizLink);
        }

        const dock = document.createElement("aside");
        dock.className = "cosmo-course-dock";
        dock.setAttribute("aria-label", "Guided CosmoVerse lesson");

        const current = index >= 0 ? course[index] : ["CosmoVerse", "Guided course", "Continue through the learning journey.", ""];
        const progress = index >= 0 ? ((index + 1) / course.length) * 100 : 0;

        dock.innerHTML =
            '<div class="course-dock-bar">' +
                '<button class="course-launch" type="button" aria-label="Open guided lesson">✦</button>' +
                '<strong>CosmoVerse guided lesson</strong>' +
                '<button class="course-toggle" type="button" aria-label="Minimize guided lesson" title="Minimize">−</button>' +
            '</div>' +
            '<div class="course-dock-body">' +
                '<div class="course-scene" aria-hidden="true"><div class="course-orb"></div></div>' +
                '<div class="course-step">' +
                    '<span class="course-kicker">Lesson ' + (index >= 0 ? index + 1 : "?") + ' of ' + course.length + '</span>' +
                    '<h3>' + current[0] + '</h3>' +
                    '<p>' + current[2] + '</p>' +
                    '<div class="course-progress" aria-label="Course progress"><span style="width:' + progress + '%"></span></div>' +
                    '<div class="course-step-actions">' +
                        '<button class="course-prev" type="button"' + (index <= 0 ? " disabled" : "") + '>← Previous</button>' +
                        '<button class="course-next" type="button">' + (index < 0 ? "Start tour" : (index >= course.length - 1 ? "Finish" : "Next lesson →")) + '</button>' +
                    '</div>' +
                '</div>' +
            '</div>';

        document.body.appendChild(dock);

        const minimized = localStorage.getItem("cosmoCourseMinimized") === "true";
        if (minimized) dock.classList.add("is-minimized");

        function getLessonUrl(targetIndex) {
            return resolveUrl(course[targetIndex][3]);
        }

        dock.querySelector(".course-toggle").addEventListener("click", function () {
            dock.classList.add("is-minimized");
            localStorage.setItem("cosmoCourseMinimized", "true");
        });

        dock.querySelector(".course-launch").addEventListener("click", function () {
            dock.classList.remove("is-minimized");
            localStorage.setItem("cosmoCourseMinimized", "false");
        });

        dock.querySelector(".course-prev").addEventListener("click", function () {
            if (index > 0) window.location.href = getLessonUrl(index - 1);
        });

        dock.querySelector(".course-next").addEventListener("click", function () {
            if (index < 0) window.location.href = getLessonUrl(0);
            else if (index < course.length - 1) window.location.href = getLessonUrl(index + 1);
            else window.location.href = resolveUrl("cosmic-passport.html");
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", createDock);
    } else {
        createDock();
    }
})();
