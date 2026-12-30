(function () {
    const form = document.getElementById("site-search-form");
    const input = document.getElementById("site-search-input");
    const resultsList = document.getElementById("site-search-results");
    const status = document.getElementById("site-search-status");
    const content = window.CosmoVerseContent;

    if (!Array.isArray(content)) {
        throw new Error("The CosmoVerse search index is unavailable.");
    }

    if (!form || !input || !resultsList || !status) {
        throw new Error("The CosmoVerse search controls could not be found.");
    }

    let matches = [];

    function renderResults() {
        const terms = input.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
        resultsList.replaceChildren();
        matches = [];

        if (!terms.length) {
            resultsList.hidden = true;
            input.setAttribute("aria-expanded", "false");
            status.textContent = "Search articles, missions, explorers, and games.";
            return;
        }

        matches = content.filter(function (item) {
            const searchable = [
                item.title,
                item.category,
                item.keywords,
                item.description
            ].join(" ").toLocaleLowerCase();
            return terms.every(function (term) {
                return searchable.includes(term);
            });
        }).slice(0, 8);

        if (!matches.length) {
            resultsList.hidden = true;
            input.setAttribute("aria-expanded", "false");
            status.textContent = "No matching destinations. Try a broader search.";
            return;
        }

        matches.forEach(function (item) {
            const result = document.createElement("li");
            const link = document.createElement("a");
            const title = document.createElement("span");
            const category = document.createElement("small");

            link.href = item.url;
            title.textContent = item.title;
            category.textContent = item.category;
            link.append(title, category);
            result.appendChild(link);
            resultsList.appendChild(result);
        });

        resultsList.hidden = false;
        input.setAttribute("aria-expanded", "true");
        status.textContent = matches.length + (matches.length === 1 ? " destination found." : " destinations found.");
    }

    input.addEventListener("input", renderResults);
    input.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown" && !resultsList.hidden) {
            const firstResult = resultsList.querySelector("a");
            if (firstResult) {
                event.preventDefault();
                firstResult.focus();
            }
        }
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (matches.length) window.location.href = matches[0].url;
    });
})();
