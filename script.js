document.addEventListener('DOMContentLoaded', function() {
    
    // --- Starfield Background --- //
    const starfield = document.getElementById('starfield');
    const ctx = starfield.getContext('2d');

    function resizeCanvas() {
        starfield.width = window.innerWidth;
        starfield.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const stars = [];
    const numStars = 500;

    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * starfield.width,
            y: Math.random() * starfield.height,
            radius: Math.random() * 1.5,
            vx: Math.floor(Math.random() * 50) - 25,
            vy: Math.floor(Math.random() * 50) - 25
        });
    }

    function draw() {
        ctx.clearRect(0, 0, starfield.width, starfield.height);
        ctx.globalCompositeOperation = "lighter";

        for (let i = 0, x = stars.length; i < x; i++) {
            const s = stars[i];

            ctx.fillStyle = "#444";
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius, 0, 2 * Math.PI);
            ctx.fill();
            ctx.fillStyle = 'black';
            ctx.stroke();
        }

        ctx.beginPath();
        for (let i = 0, x = stars.length; i < x; i++) {
            const starI = stars[i];
            ctx.moveTo(starI.x, starI.y);
            if (distance(starI, mouse) < 150) ctx.lineTo(mouse.x, mouse.y);
            for (let j = 0, x = stars.length; j < x; j++) {
                const starII = stars[j];
                if (distance(starI, starII) < 150) {
                    ctx.lineTo(starII.x, starII.y);
                }
            }
        }
        ctx.lineWidth = 0.05;
        ctx.strokeStyle = '#555';
        ctx.stroke();
    }

    function distance(point1, point2) {
        let xs = 0;
        let ys = 0;

        xs = point2.x - point1.x;
        xs = xs * xs;

        ys = point2.y - point1.y;
        ys = ys * ys;

        return Math.sqrt(xs + ys);
    }

    function update() {
        for (let i = 0, x = stars.length; i < x; i++) {
            const s = stars[i];

            s.x += s.vx / 60;
            s.y += s.vy / 60;

            if (s.x < 0 || s.x > starfield.width) s.vx = -s.vx;
            if (s.y < 0 || s.y > starfield.height) s.vy = -s.vy;
        }
    }

    const mouse = {
        x: 0,
        y: 0
    };
    starfield.addEventListener('mousemove', function(e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    function tick() {
        draw();
        update();
        requestAnimationFrame(tick);
    }
    tick();

    // --- Typing Effect --- //
    const typingElement = document.querySelector('.typing');
    if (typingElement) {
        const wordsToType = [
            "celestial systems.",
            "data-driven galaxies.",
            "interstellar models.",
        ];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentWord = wordsToType[wordIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                setTimeout(type, 2000); 
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % wordsToType.length;
                setTimeout(type, 500);
            } else {
                const typeSpeed = isDeleting ? 50 : 150;
                setTimeout(type, typeSpeed);
            }
        }
        type();
    }

    // --- GitHub Projects Fetcher --- //
    const githubUsername = 'Krishna417211';
    const projectsGrid = document.querySelector('.projects-grid');

    async function fetchProjects() {
        if (!projectsGrid) return;

        try {
            const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=created&direction=desc`);
            if (!response.ok) {
                throw new Error(`GitHub API error: ${response.status}`);
            }
            const repos = await response.json();

            const latestRepos = repos.slice(0, 6);

            projectsGrid.innerHTML = '';

            for (const repo of latestRepos) {
                const projectCard = document.createElement('div');
                projectCard.classList.add('project-card');

                projectCard.innerHTML = `
                    <h3>${repo.name.replace(/[-_]/g, ' ')}</h3>
                    <p>${repo.description || 'No description available.'}</p>
                    <div class="project-links">
                        <a href="${repo.html_url}" target="_blank" class="cta-button secondary small-button">View on GitHub <i class="fab fa-github"></i></a>
                    </div>
                `;
                projectsGrid.appendChild(projectCard);
            }

        } catch (error) {
            console.error('Failed to fetch projects:', error);
            projectsGrid.innerHTML = `<p class="error-message">Could not load projects from GitHub. Please visit my <a href="https://github.com/${githubUsername}" target="_blank">GitHub profile</a> directly.</p>`;
        }
    }

    if (document.getElementById('projects')) {
        fetchProjects();
    }

    // --- Scroll Reveal Effect --- //
    const revealElements = document.querySelectorAll('.reveal');

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        
        for (let i = 0; i < revealElements.length; i++) {
            const elementTop = revealElements[i].getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                revealElements[i].classList.add('active');
            } else {
                revealElements[i].classList.remove('active');
            }
        }
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

});
