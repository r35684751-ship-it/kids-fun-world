const board = document.getElementById("gameBoard");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const matchesDisplay = document.getElementById("matches");
const message = document.getElementById("message");

const emojis = ["🦊","🐼","🦁","🐸","🐵","🐰","🐯","🐨"];
let cards = [], first = null, second = null;
let moves = 0, matches = 0, seconds = 0;
let locked = false, timer = null, started = false, hindi = false;

function shuffle(items) {
    return [...items].sort(() => Math.random() - 0.5);
}

function updateStats() {
    movesDisplay.textContent = moves;
    matchesDisplay.textContent = `${matches}/8`;
    timerDisplay.textContent =
        String(Math.floor(seconds / 60)).padStart(2,"0") + ":" +
        String(seconds % 60).padStart(2,"0");
}

function startTimer() {
    if (started) return;
    started = true;
    timer = setInterval(() => {
        seconds++;
        updateStats();
    }, 1000);
}

function createGame() {
    clearInterval(timer);
    cards = shuffle([...emojis, ...emojis]);
    first = null;
    second = null;
    moves = 0;
    matches = 0;
    seconds = 0;
    locked = false;
    started = false;
    updateStats();
    message.textContent = hindi ? "खेल शुरू करो! 🎉" : "Let's Play! 🎉";
    board.replaceChildren();

    cards.forEach((emoji, index) => {
        const card = document.createElement("button");
        card.className = "card";
        card.type = "button";
        card.textContent = "❓";
        card.dataset.emoji = emoji;
        card.dataset.index = index;
        card.setAttribute("aria-label", "Hidden card");
        card.addEventListener("click", () => flipCard(card));
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (locked || card.classList.contains("open") || card.classList.contains("matched")) return;

    startTimer();
    card.textContent = card.dataset.emoji;
    card.classList.add("open");
    card.setAttribute("aria-label", card.dataset.emoji);

    if (!first) {
        first = card;
        return;
    }

    second = card;
    moves++;
    updateStats();

    if (first.dataset.emoji === second.dataset.emoji) {
        first.classList.add("matched");
        second.classList.add("matched");
        first.classList.remove("open");
        second.classList.remove("open");
        first = null;
        second = null;
        matches++;
        updateStats();

        if (matches === 8) {
            clearInterval(timer);
            message.textContent = hindi
                ? `शाबाश! तुम जीत गए! 🏆 ${moves} चालों में!`
                : `Amazing! You Won! 🏆 In ${moves} moves!`;
        } else {
            message.textContent = hindi ? "बहुत खूब! एक जोड़ी मिल गई! ⭐" : "Great! You found a pair! ⭐";
        }
    } else {
        locked = true;
        setTimeout(() => {
            first.textContent = "❓";
            second.textContent = "❓";
            first.classList.remove("open");
            second.classList.remove("open");
            first = null;
            second = null;
            locked = false;
        }, 850);
    }
}

document.getElementById("restart").addEventListener("click", createGame);

document.getElementById("languageBtn").addEventListener("click", () => {
    hindi = !hindi;
    document.getElementById("languageBtn").textContent = hindi ? "English" : "हिन्दी";
    document.getElementById("heading").textContent = hindi ? "🧠 याददाश्त का खेल" : "🧠 Memory Match";
    document.getElementById("subtitle").textContent = hindi ? "एक जैसे चित्रों की जोड़ी मिलाओ!" : "Find all matching Emoji pairs!";
    document.getElementById("movesLabel").textContent = hindi ? "चालें" : "Moves";
    document.getElementById("timeLabel").textContent = hindi ? "समय" : "Time";
    document.getElementById("matchesLabel").textContent = hindi ? "जोड़ियाँ" : "Matches";
    document.getElementById("restart").textContent = hindi ? "🔄 फिर से खेलें" : "🔄 Restart Game";
    message.textContent = hindi ? "खेल शुरू करो! 🎉" : "Let's Play! 🎉";
});

createGame();
