const symbols = ["☿","♀","♁","♂","♃","♄","♆","☄"];
const board = document.getElementById("board");
const movesEl = document.getElementById("moves");
const matchesEl = document.getElementById("matches");
const resultEl = document.getElementById("result");
const restartButton = document.getElementById("restart");

let flipped = [];
let matched = 0;
let moves = 0;
let locked = false;

function shuffle(items) {
    return [...items].sort(() => Math.random() - 0.5);
}

function restart() {
    flipped = [];
    matched = 0;
    moves = 0;
    locked = false;
    board.innerHTML = "";
    resultEl.textContent = "";
    movesEl.textContent = "00";
    matchesEl.textContent = "0 / 8";

    shuffle([...symbols, ...symbols]).forEach((symbol, index) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "card";
        card.dataset.symbol = symbol;
        card.setAttribute("aria-label", `Hidden space symbol ${index + 1}`);
        card.innerHTML = `<span class="card-inner"><span class="card-face card-back"></span><span class="card-face card-front">${symbol}</span></span>`;
        card.addEventListener("click", () => flipCard(card));
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (locked || card.classList.contains("flipped") || card.classList.contains("matched")) return;
    card.classList.add("flipped");
    card.setAttribute("aria-label", `Space symbol ${card.dataset.symbol}`);
    flipped.push(card);

    if (flipped.length !== 2) return;
    moves++;
    movesEl.textContent = String(moves).padStart(2, "0");

    if (flipped[0].dataset.symbol === flipped[1].dataset.symbol) {
        flipped.forEach(item => item.classList.add("matched"));
        matched++;
        matchesEl.textContent = `${matched} / 8`;
        flipped = [];
        if (matched === 8) {
            resultEl.textContent = `Nebula mapped in ${moves} moves`;
        }
    } else {
        locked = true;
        setTimeout(() => {
            flipped.forEach(item => {
                item.classList.remove("flipped");
                item.setAttribute("aria-label", "Hidden space symbol");
            });
            flipped = [];
            locked = false;
        }, 700);
    }
}

restartButton.addEventListener("click", restart);
restart();
