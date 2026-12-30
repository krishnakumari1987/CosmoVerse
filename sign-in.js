const form = document.getElementById("auth-form");
const signinTab = document.getElementById("signin-tab");
const createTab = document.getElementById("create-tab");
const nameField = document.getElementById("name-field");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("toggle-password");
const rememberInput = document.getElementById("remember");
const submitButton = document.getElementById("submit-button");
const status = document.getElementById("status");
const profileKey = "cosmoVerseExplorerProfile";
const sessionKey = "cosmoVerseSignedIn";
const protectedDestinations = new Set([
    "memory-game.html",
    "orbit-architect.html",
    "rover-sample-run.html",
    "asteroids-game.html",
    "europa-deep-dive.html",
    "gravity-slingshot-puzzle.html",
    "incursion-protocol.html"
]);

let createMode = false;

function getPostAuthDestination() {
    const destination = new URLSearchParams(window.location.search).get("return");
    return protectedDestinations.has(destination)
        ? destination
        : "cosmic-passport.html";
}

function setMode(isCreate) {
    createMode = isCreate;
    signinTab.classList.toggle("active", !isCreate);
    createTab.classList.toggle("active", isCreate);
    signinTab.setAttribute("aria-selected", String(!isCreate));
    createTab.setAttribute("aria-selected", String(isCreate));
    nameField.hidden = !isCreate;
    nameInput.required = isCreate;
    passwordInput.autocomplete = isCreate ? "new-password" : "current-password";
    document.getElementById("auth-heading").textContent = isCreate
        ? "Create your explorer profile"
        : "Welcome back, explorer";
    submitButton.firstChild.textContent = isCreate
        ? "Create local profile "
        : "Enter mission control ";
    status.textContent = "";
    status.className = "status";
}

signinTab.addEventListener("click", () => setMode(false));
createTab.addEventListener("click", () => setMode(true));

togglePassword.addEventListener("click", () => {
    const show = passwordInput.type === "password";
    passwordInput.type = show ? "text" : "password";
    togglePassword.textContent = show ? "Hide" : "Show";
    togglePassword.setAttribute("aria-label", show ? "Hide password" : "Show password");
});

document.getElementById("forgot-password").addEventListener("click", () => {
    status.textContent = emailInput.value
        ? "For this local demo, use Create profile to replace or update an explorer profile."
        : "Enter your email, then use Create profile to set up a local explorer profile.";
    status.className = "status";
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.className = "status";

    if (!emailInput.value || !passwordInput.value) {
        status.textContent = "Enter both an email and password.";
        status.className = "status error";
        return;
    }

    if (!emailInput.checkValidity()) {
        status.textContent = "Enter a valid email address.";
        status.className = "status error";
        return;
    }

    if (passwordInput.value.length < 6) {
        status.textContent = "Your password must contain at least 6 characters.";
        status.className = "status error";
        return;
    }

    if (createMode) {
        if (!nameInput.value.trim()) {
            status.textContent = "Enter an explorer name.";
            status.className = "status error";
            return;
        }

        const profile = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            createdAt: new Date().toISOString()
        };
        try {
            if (rememberInput.checked) {
                localStorage.setItem(profileKey, JSON.stringify(profile));
                sessionStorage.removeItem(profileKey);
            } else {
                sessionStorage.setItem(profileKey, JSON.stringify(profile));
                localStorage.removeItem(profileKey);
            }
            sessionStorage.setItem(sessionKey, "true");
        } catch (error) {
            console.error("Could not save the CosmoVerse profile for this browser session.", error);
            status.textContent = "Your browser could not save the profile. Check its storage settings and try again.";
            status.className = "status error";
            return;
        }
        status.textContent = `Profile ready, ${profile.name}.`;
        setTimeout(() => {
            window.location.href = getPostAuthDestination();
        }, 700);
        return;
    }

    let savedProfile = null;
    try {
        savedProfile = JSON.parse(
            localStorage.getItem(profileKey) || sessionStorage.getItem(profileKey) || "null"
        );
    } catch {
        savedProfile = null;
    }

    if (!savedProfile || savedProfile.email.toLowerCase() !== emailInput.value.trim().toLowerCase()) {
        status.textContent = "No local profile matches this email. Create a profile to begin.";
        status.className = "status error";
        return;
    }

    try {
        sessionStorage.setItem(sessionKey, "true");
    } catch (error) {
        console.error("Could not save the CosmoVerse sign-in session.", error);
        status.textContent = "Your browser could not save the sign-in session. Check its storage settings and try again.";
        status.className = "status error";
        return;
    }

    status.textContent = `Welcome back, ${savedProfile.name}.`;
    setTimeout(() => {
        window.location.href = getPostAuthDestination();
    }, 700);
});
