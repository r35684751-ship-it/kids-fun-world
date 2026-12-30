const board = document.getElementById("board");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const message = document.getElementById("message");

let numbers = [];
let moves = 0;
let seconds = 0;
let timer = null;
let started = false;
let hindi = false;
let finished = false;

function updateStats() {
    movesDisplay.textContent = moves;
    timerDisplay.textContent =
        String(Math.floor(seconds / 60)).padStart(2, "0") + ":" +
        String(seconds % 60).padStart(2, "0");
}

function startTimer() {
    if (started) return;
    started = true;
    timer = setInterval(() => {
        seconds++;
        updateStats();
    }, 1000);
}

function drawBoard() {
    board.replaceChildren();

    numbers.forEach((number, index) => {
        const tile = document.createElement("button");
        tile.className = number === 0 ? "tile empty" : "tile";
        tile.textContent = number || "";
        tile.disabled = number === 0 || finished;
        tile.addEventListener("click", () => moveTile(index));
        board.appendChild(tile);
    });
}

function isSolvable(arr) {
    let inversions = 0;
    const values = arr.filter(n => n !== 0);

    for (let i = 0; i < values.length; i++) {
        for (let j = i + 1; j < values.length; j++) {
            if (values[i] > values[j]) inversions++;
        }
    }
    return inversions % 2 === 0;
}

function shufflePuzzle() {
    let shuffled;

    do {
        shuffled = Array.from({length: 9}, (_, i) => i);
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
    } while (!isSolvable(shuffled) || shuffled.every((n, i) => n === (i + 1) % 9));

    numbers = shuffled;
    moves = 0;
    seconds = 0;
    started = false;
    finished = false;
    clearInterval(timer);
    updateStats();
    message.textContent = hindi ? "पहेलियाँ सुलझाओ! 🎯" : "Let's solve the puzzle! 🎯";
    drawBoard();
}

function moveTile(index) {
    if (finished) return;

    const empty = numbers.indexOf(0);
    const row = Math.floor(index / 3);
    const col = index % 3;
    const emptyRow = Math.floor(empty / 3);
    const emptyCol = empty % 3;

    if (Math.abs(row - emptyRow) + Math.abs(col - emptyCol) !== 1) return;

    startTimer();
    [numbers[index], numbers[empty]] = [numbers[empty], numbers[index]];
    moves++;
    updateStats();
    drawBoard();

    if (numbers.every((number, i) => number === (i + 1) % 9)) {
        finished = true;
        clearInterval(timer);
        drawBoard();
        message.textContent = hindi
            ? `शाबाश! तुम जीत गए! 🏆 ${moves} चालों में!`
            : `Amazing! Puzzle solved! 🏆 ${moves} moves!`;
    }
}

document.getElementById("shuffle").addEventListener("click", shufflePuzzle);
document.getElementById("restart").addEventListener("click", shufflePuzzle);

document.getElementById("language").addEventListener("click", () => {
    hindi = !hindi;
    document.getElementById("language").textContent = hindi ? "English" : "हिन्दी";
    document.getElementById("heading").textContent = hindi ? "🧩 नंबर पहेली" : "🧩 Sliding Puzzle";
    document.getElementById("subtitle").textContent = hindi ? "1 से 8 तक नंबर सही क्रम में लगाओ!" : "Arrange the numbers from 1 to 8!";
    document.getElementById("movesLabel").textContent = hindi ? "चालें" : "Moves";
    document.getElementById("timeLabel").textContent = hindi ? "समय" : "Time";
    document.getElementById("shuffle").textContent = hindi ? "🔀 मिलाओ" : "🔀 Shuffle";
    document.getElementById("restart").textContent = hindi ? "🔄 फिर शुरू करो" : "🔄 Restart";
    message.textContent = hindi ? "पहेलियाँ सुलझाओ! 🎯" : "Let's solve the puzzle! 🎯";
});

shufflePuzzle();
