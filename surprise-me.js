(function () {
    const content = window.CosmoVerseContent;
    const category = document.getElementById("discovery-category");
    const title = document.getElementById("discovery-title");
    const description = document.getElementById("discovery-description");
    const link = document.getElementById("discovery-link");
    const button = document.getElementById("surprise-button");

    if (!Array.isArray(content) || !content.length) {
        throw new Error("The CosmoVerse discovery index is unavailable.");
    }

    if (!category || !title || !description || !link || !button) {
        throw new Error("The Surprise Me page controls could not be found.");
    }

    let previousUrl = "";

    function chooseDiscovery() {
        const choices = content.filter(function (item) {
            return item.url !== previousUrl;
        });
        const discovery = choices[Math.floor(Math.random() * choices.length)];
        previousUrl = discovery.url;

        category.textContent = discovery.category;
        title.textContent = discovery.title;
        description.textContent = discovery.description;
        link.href = "" + discovery.url;
    }

    button.addEventListener("click", chooseDiscovery);
    chooseDiscovery();
})();
