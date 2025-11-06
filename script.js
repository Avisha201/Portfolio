function smoothScroll(target) {
            const element = document.getElementById(target);
            const start = window.pageYOffset;
            const targetPosition = element.offsetTop - 80;
            const distance = targetPosition - start;
            const duration = 2000;
            let startTime = null;
            
            function animation(currentTime) {
                if (startTime === null) startTime = currentTime;
                const timeElapsed = currentTime - startTime;
                const run = easeInOutCubic(timeElapsed, start, distance, duration);
                window.scrollTo(0, run);
                if (timeElapsed < duration) requestAnimationFrame(animation);
            }
            
            function easeInOutCubic(t, b, c, d) {
                t /= d/2;
                if (t < 1) return c/2*t*t*t + b;
                t -= 2;
                return c/2*(t*t*t + 2) + b;
            }
            
            requestAnimationFrame(animation);
        }
        
        // Cursor glow effect
        const cursorGlow = document.querySelector('.cursor-glow');
        const particles = document.querySelector('.magic-particles');
        
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.transform = translate(${e.clientX - 60}px, ${e.clientY - 60}px);
            
            // Create magic particles
            if (Math.random() > 0.8) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = e.clientX + 'px';
                particle.style.top = e.clientY + 'px';
                particles.appendChild(particle);
                setTimeout(() => particle.remove(), 1000);
            }
        });
        
        // Matrix effect
        function createMatrix() {
            const matrix = document.querySelector('.matrix-bg');
            const chars = '01🎵💻🎹⭐🚀';
            
            setInterval(() => {
                const char = document.createElement('div');
                char.className = 'matrix-char';
                char.textContent = chars[Math.floor(Math.random() * chars.length)];
                char.style.left = Math.random() * 100 + '%';
                char.style.animationDuration = (Math.random() * 3 + 2) + 's';
                matrix.appendChild(char);
                setTimeout(() => char.remove(), 5000);
            }, 200);
        }