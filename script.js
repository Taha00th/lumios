document.addEventListener('DOMContentLoaded', () => {
    // --- 0. Helper Functions ---
    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <=
            (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    // --- 1. Scroll Animations ---
    const scrollElements = document.querySelectorAll('.feature-card, .download-box');

    // Initial State
    scrollElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });

    const displayScrollElement = (element) => {
        element.style.opacity = 1;
        element.style.transform = 'translateY(0)';
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.25)) {
                displayScrollElement(el);
            }
        });
    };

    window.addEventListener('scroll', handleScrollAnimation);
    handleScrollAnimation();


    // --- 2. Particle System ---
    const particleCanvas = document.getElementById('hero-particles');
    if (particleCanvas) {
        const ctx = particleCanvas.getContext('2d');
        let particlesArray;

        const resizeCanvas = () => {
            particleCanvas.width = window.innerWidth;
            particleCanvas.height = window.innerHeight;
        }
        resizeCanvas();

        class Particle {
            constructor() {
                this.x = Math.random() * particleCanvas.width;
                this.y = Math.random() * particleCanvas.height;
                this.size = Math.random() * 2;
                this.speedX = (Math.random() * 1.5 - 0.75);
                this.speedY = (Math.random() * 1.5 - 0.75);
                this.color = '#7b2cbf';
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x > particleCanvas.width) this.x = 0;
                if (this.x < 0) this.x = particleCanvas.width;
                if (this.y > particleCanvas.height) this.y = 0;
                if (this.y < 0) this.y = particleCanvas.height;
            }
            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particlesArray = [];
            const numberOfParticles = (particleCanvas.width * particleCanvas.height) / 15000;
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();

                for (let j = i; j < particlesArray.length; j++) {
                    const dx = particlesArray[i].x - particlesArray[j].x;
                    const dy = particlesArray[i].y - particlesArray[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 100) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(123, 44, 191, ${1 - distance / 100})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                        ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }

        window.addEventListener('resize', () => {
            resizeCanvas();
            initParticles();
        });

        initParticles();
        animateParticles();
    }


    // --- 3. 3D Tilt Effect ---
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const xRotation = -((y - rect.height / 2) / rect.height * 20);
            const yRotation = (x - rect.width / 2) / rect.width * 20;

            card.style.transform = `perspective(1000px) scale(1.02) rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) scale(1) rotateX(0) rotateY(0)';
        });
    });

    // --- 4. Stats Counter ---
    const stats = document.querySelectorAll('.stat-number');
    let hasAnimatedStats = false;

    const animateStats = () => {
        if (hasAnimatedStats) return;
        const section = document.querySelector('.stats-section');

        if (section && elementInView(section, 1.1)) {
            stats.forEach(stat => {
                const target = +stat.getAttribute('data-target');
                const isFloat = target % 1 !== 0;
                const duration = 2000;
                const increment = target / (duration / 16);

                let current = 0;
                const updateCount = () => {
                    current += increment;
                    if (current < target) {
                        stat.innerText = isFloat ? current.toFixed(1) : Math.ceil(current);
                        requestAnimationFrame(updateCount);
                    } else {
                        stat.innerText = target;
                    }
                };
                updateCount();
            });
            hasAnimatedStats = true;
        }
    };
    window.addEventListener('scroll', animateStats);
    animateStats();


    // --- 5. FAQ Accordion ---
    const faqs = document.querySelectorAll('.faq-question');
    faqs.forEach(question => {
        question.addEventListener('click', () => {
            question.classList.toggle('active');
            const answer = question.nextElementSibling;

            if (question.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = 0;
            }
        });
    });

    // --- 6. Custom Interactive Cursor ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (cursorDot && cursorOutline) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 400, fill: "forwards", easing: "ease-out" });
        });

        document.querySelectorAll('a, button').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursorOutline.style.backgroundColor = 'rgba(123, 44, 191, 0.2)';
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.backgroundColor = 'transparent';
            });
        });
    }

    // --- 7. Konami Code Easter Egg ---
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                triggerConfetti();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });

    function triggerConfetti() {
        console.log("Konami Code Activated!");
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = '50%';
            confetti.style.top = '50%';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
            confetti.style.zIndex = '10000';
            confetti.style.borderRadius = '50%';

            const angle = Math.random() * Math.PI * 2;
            const velocity = 5 + Math.random() * 10;
            const tx = Math.cos(angle) * velocity * 20;
            const ty = Math.sin(angle) * velocity * 20;

            confetti.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1000 + Math.random() * 1000,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
                fill: 'forwards'
            });
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 2000);
        }
    }

    // --- 8. Cat Emoji Rain on Logo Click ---
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.style.cursor = 'pointer';
        logo.addEventListener('click', () => {
            const emojis = ['🐱', '😸', '😹', '😻', '😼', '😽', '🙀', '😿', '😾', '🐾'];
            for (let i = 0; i < 15; i++) {
                const span = document.createElement('span');
                span.innerText = emojis[Math.floor(Math.random() * emojis.length)];
                span.style.position = 'fixed';
                span.style.left = (Math.random() * window.innerWidth) + 'px';
                span.style.bottom = '-50px';
                span.style.fontSize = (20 + Math.random() * 30) + 'px';
                span.style.zIndex = '9999';
                span.style.transition = 'transform 3s ease-out, opacity 3s';
                span.style.pointerEvents = 'none';
                document.body.appendChild(span);

                setTimeout(() => {
                    span.style.transform = `translateY(-${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`;
                    span.style.opacity = '0';
                }, 50);

                setTimeout(() => span.remove(), 3000);
            }
        });
    }

    // --- 9. Cat Catcher Minigame ---
    const modal = document.getElementById('game-modal');
    const playBtn = document.getElementById('play-game-btn');
    const closeBtn = document.querySelector('.close-modal');
    const startBtn = document.getElementById('start-game-btn');
    const gameCanvas = document.getElementById('snake-canvas');
    const scoreEl = document.getElementById('game-score');

    if (modal && gameCanvas) {
        const ctx = gameCanvas.getContext('2d');
        let gameInterval;
        let cats = [];
        let basket = { x: 175, y: 360, width: 60, height: 20 };
        let score = 0;
        let isGameRunning = false;

        // Input handling
        let rightPressed = false;
        let leftPressed = false;

        playBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
        });

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            stopGame();
        });

        window.addEventListener('click', (e) => {
            if (e.target == modal) {
                modal.style.display = 'none';
                stopGame();
            }
        });

        startBtn.addEventListener('click', () => {
            startGame();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') rightPressed = true;
            if (e.key === 'ArrowLeft') leftPressed = true;
        });

        document.addEventListener('keyup', (e) => {
            if (e.key === 'ArrowRight') rightPressed = false;
            if (e.key === 'ArrowLeft') leftPressed = false;
        });

        // Mouse control for basket
        gameCanvas.addEventListener('mousemove', (e) => {
            const rect = gameCanvas.getBoundingClientRect();
            const relativeX = e.clientX - rect.left;
            if (relativeX > 0 && relativeX < gameCanvas.width) {
                basket.x = relativeX - basket.width / 2;
            }
        });

        function startGame() {
            score = 0;
            scoreEl.innerText = score;
            cats = [];
            isGameRunning = true;
            startBtn.style.display = 'none';
            if (gameInterval) clearInterval(gameInterval);
            gameInterval = setInterval(updateGame, 20); // 50 FPS
        }

        function stopGame() {
            isGameRunning = false;
            clearInterval(gameInterval);
            startBtn.style.display = 'inline-block';
            startBtn.innerText = "Tekrar Oyna";
        }

        function spawnCat() {
            const difficultyMultiplier = Math.min(score, 100);
            const spawnChance = 0.01 + (Math.floor(score / 5) * 0.002);
            const maxSpawnChance = 0.08;

            if (Math.random() < Math.min(spawnChance, maxSpawnChance)) {
                cats.push({
                    x: Math.random() * (gameCanvas.width - 30),
                    y: -30,
                    speed: 1.5 + (Math.random() * 2) + (score * 0.05),
                    emoji: ['🐱', '😹', '🙀', '😽'][Math.floor(Math.random() * 4)]
                });
            }
        }

        function updateGame() {
            if (!isGameRunning) return;

            // Move Basket
            if (rightPressed && basket.x < gameCanvas.width - basket.width) {
                basket.x += 7;
            } else if (leftPressed && basket.x > 0) {
                basket.x -= 7;
            }

            // Move Cats
            spawnCat();
            for (let i = 0; i < cats.length; i++) {
                cats[i].y += cats[i].speed;

                // Collision Detection
                if (
                    cats[i].y + 30 > basket.y &&
                    cats[i].y < basket.y + basket.height &&
                    cats[i].x + 30 > basket.x &&
                    cats[i].x < basket.x + basket.width
                ) {
                    score++;
                    scoreEl.innerText = score;

                    scoreEl.style.transform = "scale(1.5)";
                    setTimeout(() => scoreEl.style.transform = "scale(1)", 100);

                    cats.splice(i, 1);
                    i--;
                } else if (cats[i].y > gameCanvas.height) {
                    // Missed cat - GAME OVER
                    gameOver();
                    return;
                }
            }

            // Draw
            ctx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);

            // Draw Basket
            ctx.fillStyle = '#7b2cbf';
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#9d4edd';
            ctx.fillRect(basket.x, basket.y, basket.width, basket.height);
            ctx.shadowBlur = 0;

            // Draw Cats
            ctx.font = '24px Arial';
            for (let i = 0; i < cats.length; i++) {
                ctx.fillText(cats[i].emoji, cats[i].x, cats[i].y);
            }
        }

        function gameOver() {
            isGameRunning = false;
            clearInterval(gameInterval);

            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);

            ctx.fillStyle = '#ff4d4d';
            ctx.font = 'bold 30px Arial';
            ctx.textAlign = 'center';
            ctx.fillText("OYUN BİTTİ!", gameCanvas.width / 2, gameCanvas.height / 2 - 20);

            ctx.fillStyle = '#fff';
            ctx.font = '20px Arial';
            ctx.fillText("Skorun: " + score, gameCanvas.width / 2, gameCanvas.height / 2 + 20);

            startBtn.style.display = 'inline-block';
            startBtn.innerText = "Tekrar Oyna";
        }
    }
});
