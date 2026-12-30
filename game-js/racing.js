const track = document.getElementById("track");
const player = document.getElementById("player");
const startScreen = document.getElementById("startScreen");
const scoreDisplay = document.getElementById("score");
const bestDisplay = document.getElementById("best");
const message = document.getElementById("message");

let playerX = 50;
let enemies = [];
let score = 0;
let best = Number(localStorage.getItem("racingBest") || 0);
let running = false;
let hindi = false;
let animation = null;
let lastTime = 0;
let spawnTime = 0;
let speed = 190;

bestDisplay.textContent = best;

function move(direction) {
    if (!running) return;
    playerX = Math.max(23, Math.min(77, playerX + direction * 9));
    player.style.left = `calc(${playerX}% - 21px)`;
}

function createEnemy() {
    const enemy = document.createElement("div");
    enemy.className = "car enemy";
    enemy.textContent = ["🚕","🚙","🚗"][Math.floor(Math.random() * 3)];
    enemy.dataset.y = "-75";
    enemy.dataset.x = String([30,50,70][Math.floor(Math.random() * 3)]);
    enemy.style.left = `calc(${enemy.dataset.x}% - 21px)`;
    track.appendChild(enemy);
    enemies.push(enemy);
}

function endGame() {
    running = false;
    cancelAnimationFrame(animation);
    startScreen.style.display = "flex";
    document.getElementById("startTitle").textContent = hindi ? "खेल खत्म! 😢" : "Game Over! 😢";
    document.getElementById("start").textContent = hindi ? "फिर से खेलें" : "▶ PLAY AGAIN";
    message.textContent = hindi ? `तुम्हारा स्कोर: ${score}` : `Your score: ${score}`;
    if (score > best) {
        best = score;
        localStorage.setItem("racingBest", best);
        bestDisplay.textContent = best;
    }
}

function update(time) {
    if (!running) return;
    const delta = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;
    spawnTime += delta;

    if (spawnTime > Math.max(0.65, 1.25 - score / 120)) {
        createEnemy();
        spawnTime = 0;
    }

    enemies.forEach((enemy, index) => {
        let y = Number(enemy.dataset.y) + speed * delta;
        enemy.dataset.y = y;
        enemy.style.top = y + "px";

        const enemyX = Number(enemy.dataset.x);
        if (y > 425 && y < 495 && Math.abs(enemyX - playerX) < 13) {
            endGame();
            return;
        }

        if (y > 530) {
            enemy.remove();
            enemies.splice(index, 1);
            score += 10;
            speed = Math.min(390, 190 + score * 0.7);
            scoreDisplay.textContent = score;
        }
    });

    if (running) animation = requestAnimationFrame(update);
}

function startGame() {
    enemies.forEach(enemy => enemy.remove());
    enemies = [];
    playerX = 50;
    player.style.left = "calc(50% - 21px)";
    score = 0;
    speed = 190;
    spawnTime = 0;
    scoreDisplay.textContent = "0";
    startScreen.style.display = "none";
    message.textContent = hindi ? "गाड़ी चलाओ और बचो! 🏎️" : "Drive carefully! 🏎️";
    running = true;
    lastTime = performance.now();
    animation = requestAnimationFrame(update);
}

document.getElementById("start").addEventListener("click", startGame);
document.getElementById("left").addEventListener("pointerdown", () => move(-1));
document.getElementById("right").addEventListener("pointerdown", () => move(1));

document.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "a") move(-1);
    if (event.key === "ArrowRight" || event.key === "d") move(1);
});

document.getElementById("language").addEventListener("click", () => {
    hindi = !hindi;
    document.getElementById("language").textContent = hindi ? "English" : "हिन्दी";
    document.getElementById("heading").textContent = hindi ? "🏎️ कार रेसिंग" : "🏎️ Mini Racing";
    document.getElementById("subtitle").textContent = hindi ? "दूसरी गाड़ियों से बचकर आगे बढ़ो!" : "Avoid other cars and drive as far as you can!";
    document.getElementById("scoreLabel").textContent = hindi ? "स्कोर" : "Score";
    document.getElementById("bestLabel").textContent = hindi ? "सर्वश्रेष्ठ" : "Best";
    document.getElementById("startTitle").textContent = hindi ? "रेस के लिए तैयार?" : "Ready to Race?";
    document.getElementById("start").textContent = hindi ? "▶ खेल शुरू करो" : "▶ START GAME";
    message.textContent = hindi ? "तीर वाले बटन से गाड़ी चलाओ!" : "Use arrow keys or buttons to drive!";
});

