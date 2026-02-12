const yesBtn = document.getElementById('yesBtn');
        const noBtn = document.getElementById('noBtn');
        const invitationCard = document.getElementById('invitationCard');
        const celebration = document.getElementById('celebration');
        const sadScreen = document.getElementById('sadScreen');
        const backBtn = document.getElementById('backBtn');
        const canvas = document.getElementById('fireworksCanvas');
        const ctx = canvas.getContext('2d');

        // Set canvas size
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let noClickCount = 0;

        // Move NO button on hover (desktop) and touch (mobile)
        function moveNoButton() {
            noClickCount++;
            
            // After 3 attempts, show sad screen
            if (noClickCount >= 0) {
                showSadScreen();
                return;
            }
            
            const maxX = window.innerWidth - noBtn.offsetWidth - 50;
            const maxY = window.innerHeight - noBtn.offsetHeight - 50;
            
            const randomX = Math.max(20, Math.random() * maxX);
            const randomY = Math.max(100, Math.random() * maxY);
            
            noBtn.style.position = 'fixed';
            noBtn.style.left = randomX + 'px';
            noBtn.style.top = randomY + 'px';
        }

        // Show sad screen
        function showSadScreen() {
            invitationCard.style.opacity = '0';
            invitationCard.style.transform = 'scale(0.8)';
            
            setTimeout(() => {
                invitationCard.style.display = 'none';
                sadScreen.classList.add('show');
            }, 500);
        }

        // For desktop (mouse hover)
        noBtn.addEventListener('mouseenter', moveNoButton);

        // For mobile (touch/tap)
        noBtn.addEventListener('touchstart', (e) => {
            e.preventDefault(); // Prevent default touch behavior
            moveNoButton();
        });

        // Also move on click attempt (extra safety)
        noBtn.addEventListener('click', (e) => {
            e.preventDefault();
            moveNoButton();
        });

        // Back button - go back to saying YES
        backBtn.addEventListener('click', () => {
            sadScreen.classList.remove('show');
            celebration.classList.add('show');
            startFireworks();
        });

        // YES button click - show celebration and fireworks
        yesBtn.addEventListener('click', () => {
            invitationCard.style.opacity = '0';
            invitationCard.style.transform = 'scale(0.8)';
            
            setTimeout(() => {
                invitationCard.style.display = 'none';
                celebration.classList.add('show');
                startFireworks();
            }, 500);
        });

        // Fireworks animation
        class Particle {
            constructor(x, y, color) {
                this.x = x;
                this.y = y;
                this.color = color;
                this.velocity = {
                    x: (Math.random() - 0.5) * 8,
                    y: (Math.random() - 0.5) * 8
                };
                this.alpha = 1;
                this.decay = Math.random() * 0.02 + 0.01;
            }

            draw() {
                ctx.save();
                ctx.globalAlpha = this.alpha;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }

            update() {
                this.velocity.y += 0.1;
                this.x += this.velocity.x;
                this.y += this.velocity.y;
                this.alpha -= this.decay;
            }
        }

        let particles = [];
        const colors = ['#9b59b6', '#e91e63', '#ff69b4', '#dda0dd', '#ba55d3', '#da70d6'];

        function createFirework(x, y) {
            const particleCount = 50;
            for (let i = 0; i < particleCount; i++) {
                const color = colors[Math.floor(Math.random() * colors.length)];
                particles.push(new Particle(x, y, color));
            }
        }

        function animate() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            particles.forEach((particle, index) => {
                particle.update();
                particle.draw();

                if (particle.alpha <= 0) {
                    particles.splice(index, 1);
                }
            });

            requestAnimationFrame(animate);
        }

        function startFireworks() {
            animate();
            
            // Create fireworks at random intervals
            setInterval(() => {
                const x = Math.random() * canvas.width;
                const y = Math.random() * canvas.height * 0.7;
                createFirework(x, y);
            }, 400);

            // Initial burst
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    const x = Math.random() * canvas.width;
                    const y = Math.random() * canvas.height * 0.7;
                    createFirework(x, y);
                }, i * 200);
            }
        }

        // Resize canvas on window resize
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });