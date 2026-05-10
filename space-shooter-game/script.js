const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");
const scoreDisplay = document.getElementById("score");
const startBtn = document.getElementById("startBtn");

let playerX = 175;
let score = 0;
let gameRunning = false;

/* =========================
   PLAYER MOVEMENT
========================= */

document.addEventListener("keydown", (e) => {

    if (!gameRunning) return;

    // Move Left
    if (e.key === "ArrowLeft" && playerX > 0) {
        playerX -= 20;
    }

    // Move Right
    if (e.key === "ArrowRight" && playerX < 350) {
        playerX += 20;
    }

    player.style.left = playerX + "px";

    // Shoot Bullet
    if (e.key === " ") {
        shootBullet();
    }
});

/* =========================
   SHOOT BULLET
========================= */

function shootBullet() {

    const bullet = document.createElement("div");
    bullet.classList.add("bullet");

    bullet.style.left = playerX + 22 + "px";
    bullet.style.bottom = "60px";

    gameArea.appendChild(bullet);

    let bulletInterval = setInterval(() => {

        let bulletBottom = parseInt(bullet.style.bottom);

        bullet.style.bottom = bulletBottom + 10 + "px";

        // Remove bullet if out of screen
        if (bulletBottom > 600) {
            bullet.remove();
            clearInterval(bulletInterval);
        }

        // Collision Detection
        const enemies = document.querySelectorAll(".enemy");

        enemies.forEach((enemy) => {

            let enemyTop = parseInt(enemy.style.top);
            let enemyLeft = parseInt(enemy.style.left);

            if (
                bulletBottom > 600 - enemyTop - 40 &&
                bulletBottom < 600 - enemyTop + 40 &&
                parseInt(bullet.style.left) > enemyLeft &&
                parseInt(bullet.style.left) < enemyLeft + 40
            ) {

                enemy.remove();
                bullet.remove();

                clearInterval(bulletInterval);

                score++;
                scoreDisplay.innerText = score;
            }
        });

    }, 30);
}

/* =========================
   CREATE ENEMY
========================= */

function createEnemy() {

    if (!gameRunning) return;

    const enemy = document.createElement("div");

    enemy.classList.add("enemy");

    let enemyX = Math.floor(Math.random() * 360);

    enemy.style.left = enemyX + "px";
    enemy.style.top = "0px";

    gameArea.appendChild(enemy);

    let enemyInterval = setInterval(() => {

        let enemyTop = parseInt(enemy.style.top);

        enemy.style.top = enemyTop + 5 + "px";

        // Game Over
        if (enemyTop > 560) {

            alert("Game Over! Your Score: " + score);

            location.reload();
        }

    }, 50);
}

/* =========================
   START GAME
========================= */

startBtn.addEventListener("click", () => {

    if (gameRunning) return;

    gameRunning = true;

    // Create enemies every second
    setInterval(createEnemy, 1000);

    // Hide button
    startBtn.style.display = "none";
});