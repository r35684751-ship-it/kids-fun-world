const board = document.getElementById("board");
const message = document.getElementById("message");
const movesText = document.getElementById("moves");
const foundText = document.getElementById("found");
let player = 12;
let treasure = 0;
let moves = 0;
let found = 0;
let gameOver = false;
let hindi = false;
let visited = new Set([12]);

function drawBoard() {
    board.innerHTML = "";
    for (let i = 0; i < 25; i++) {
        const cell = document.createElement("button");
        cell.className = "cell";
        cell.textContent = visited.has(i) ? "🌿" : "❔";
        if (i === player) {
            cell.textContent = "🧒";
            cell.classList.add("player");
        }
        if (i === treasure && found === 0) {
            cell.textContent = visited.has(i) ? "💎" : "❔";
        }
        cell.disabled = gameOver || Math.abs(Math.floor(i / 5) - Math.floor(player / 5)) + Math.abs(i % 5 - player % 5) !== 1;
        cell.addEventListener("click", () => movePlayer(i));
        board.appendChild(cell);
    }
}

function movePlayer(next) {
    if (gameOver) return;
    const distance = Math.abs(Math.floor(next / 5) - Math.floor(player / 5)) + Math.abs(next % 5 - player % 5);
    if (distance !== 1) return;
    player = next;
    moves++;
    visited.add(player);
    movesText.textContent = moves;
    if (player === treasure) {
        found = 1;
        foundText.textContent = found;
        message.textContent = hindi ? "🎉 शाबाश! आपने खजाना खोज लिया!" : "🎉 Amazing! You found the treasure!";
        gameOver = true;
        if (window.KidsRewards) window.KidsRewards.addPoints?.(10);
    } else {
        message.textContent = hindi ? "अच्छा! आगे बढ़ते रहो।" : "Great! Keep exploring.";
    }
    drawBoard();
}

function restartGame() {
    player = 12;
    treasure = Math.floor(Math.random() * 25);
    while (treasure === player) treasure = Math.floor(Math.random() * 25);
    moves = 0;
    found = 0;
    gameOver = false;
    visited = new Set([12]);
    movesText.textContent = "0";
    foundText.textContent = "0";
    message.textContent = hindi ? "खजाना खोजने के लिए पास वाली जगह चुनें!" : "Tap a nearby tile to explore!";
    drawBoard();
}

document.getElementById("restart").addEventListener("click", restartGame);
document.getElementById("language").addEventListener("click", () => {
    hindi = !hindi;
    document.getElementById("subtitle").textContent = hindi ? "छिपा हुआ खजाना खोजें!" : "Find the hidden treasure!";
    message.textContent = hindi ? "पास वाली जगह चुनें!" : "Tap a nearby tile to explore!";
});
restartGame();
