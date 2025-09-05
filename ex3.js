document.addEventListener('DOMContentLoaded', () => {
    const intro = document.getElementById('intro');
    const rocket = document.getElementById('rocket');
    const countdownDisplay = document.getElementById('countdown');
    const gameCanvas = document.getElementById('gameCanvas');
    const gameTitle = document.getElementById('game-title');
    const scoreDisplay = document.getElementById('score');
    const trophy = document.getElementById('trophy');
    const ctx = gameCanvas.getContext('2d');

    let score = 0;
    let gameActive = false;

    // Lógica da Introdução e Contagem Regressiva
    function startIntro() {
        let count = 5;
        countdownDisplay.textContent = count;

        const countdownInterval = setInterval(() => {
            count--;
            if (count >= 0) {
                countdownDisplay.textContent = count;
            } else {
                clearInterval(countdownInterval);
                countdownDisplay.textContent = 'DECOLAR!';
                rocket.style.bottom = '100%'; // Foguete decola
                setTimeout(() => {
                    intro.style.display = 'none';
                    startGame();
                }, 2000);
            }
        }, 1000);
    }

    startIntro();

    // Configurações do Jogo
    const player = {
        x: gameCanvas.width / 2 - 25,
        y: gameCanvas.height - 60,
        width: 50,
        height: 30,
        speed: 8,
        dx: 0
    };

    const bullets = [];
    const aliens = [];
    const alienRows = 6;
    const alienCols = 12;
    let alienDirection = 1;
    let alienSpeed = 1.5;

    // Desenhar o Jogador (Nave)
    function drawPlayer() {
        ctx.fillStyle = '#00ff00'; // Verde Atari
        ctx.fillRect(player.x, player.y, player.width, player.height);
    }

    // Desenhar os Aliens
    function createAliens() {
        for (let r = 0; r < alienRows; r++) {
            for (let c = 0; c < alienCols; c++) {
                aliens.push({
                    x: c * 60 + 40,
                    y: r * 40 + 50,
                    width: 30,
                    height: 20
                });
            }
        }
    }

    function drawAliens() {
        ctx.fillStyle = '#ff0000'; // Vermelho Atari
        aliens.forEach(alien => {
            ctx.fillRect(alien.x, alien.y, alien.width, alien.height);
        });
    }

    // Desenhar os Tiros
    function drawBullets() {
        ctx.fillStyle = '#ffffff';
        bullets.forEach(bullet => {
            ctx.fillRect(bullet.x, bullet.y, 5, 10);
        });
    }

    // Atualizar Posições
    function update() {
        if (!gameActive) return;

        ctx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);

        drawPlayer();
        drawAliens();
        drawBullets();

        // Movimento do Jogador
        player.x += player.dx;

        // Limites da tela para o jogador
        if (player.x < 0) player.x = 0;
        if (player.x + player.width > gameCanvas.width) {
            player.x = gameCanvas.width - player.width;
        }

        // Movimento dos Tiros
        bullets.forEach((bullet, index) => {
            bullet.y -= 5;
            if (bullet.y < 0) {
                bullets.splice(index, 1);
            }

            // Detecção de colisão
            aliens.forEach((alien, alienIndex) => {
                if (
                    bullet.x < alien.x + alien.width &&
                    bullet.x + bullet.width > alien.x &&
                    bullet.y < alien.y + alien.height &&
                    bullet.y + bullet.height > alien.y
                ) {
                    // Remove o alien e o tiro
                    setTimeout(() => {
                        aliens.splice(alienIndex, 1);
                        bullets.splice(index, 1);
                        updateScore(100);
                    }, 0);
                }
            });
        });

        // Movimento dos Aliens
        let changeDirection = false;
        aliens.forEach(alien => {
            alien.x += alienSpeed * alienDirection;
            if (alien.x + alien.width > gameCanvas.width || alien.x < 0) {
                changeDirection = true;
            }
        });

        if (changeDirection) {
            alienDirection *= -1;
            aliens.forEach(alien => {
                alien.y += 20; // Aliens descem
            });
        }

        requestAnimationFrame(update);
    }

    // Atualizar Placar
    function updateScore(points) {
        score += points;
        scoreDisplay.textContent = score;

        if (score >= 3000) {
            trophy.style.display = 'block';
        }
    }

    // Controles
    function moveRight() {
        player.dx = player.speed;
    }

    function moveLeft() {
        player.dx = -player.speed;
    }

    function stop() {
        player.dx = 0;
    }

    function shoot() {
        bullets.push({
            x: player.x + player.width / 2 - 2.5,
            y: player.y,
            width: 5,
            height: 10
        });
    }

    function keyDown(e) {
        if (e.key === 'ArrowRight' || e.key === 'd') {
            moveRight();
        } else if (e.key === 'ArrowLeft' || e.key === 'a') {
            moveLeft();
        } else if (e.key === ' ' || e.key === 'Spacebar') {
            shoot();
        }
    }

    function keyUp(e) {
        if (
            e.key === 'ArrowRight' ||
            e.key === 'd' ||
            e.key === 'ArrowLeft' ||
            e.key === 'a'
        ) {
            stop();
        }
    }

    // Iniciar o Jogo
    function startGame() {
        gameCanvas.style.display = 'block';
        gameTitle.style.display = 'block';
        gameActive = true;
        createAliens();
        update();
    }

    document.addEventListener('keydown', keyDown);
    document.addEventListener('keyup', keyUp);
});