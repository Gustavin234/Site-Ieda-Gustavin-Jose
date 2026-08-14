/* ===========================
   INICIALIZAÇÃO
   =========================== */
   document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    // Inicializar todos os módulos
    initPreloader();
    initLenis();
    initNavbar();
    initMobileMenu();
    initHeroAnimations();
    initScrollAnimations();
    initStatCounters();
    initCustomCursor();
    initContactForm();
    initBackToTop();
    initCanvasParticles();
    initGalleryHover();
});

/* ===========================
   PRELOADER
   =========================== */
function initPreloader() {
    const preloader = document.getElementById('preloader');

    gsap.to(preloader, {
        yPercent: -100,
        duration: 1,
        ease: 'power4.inOut',
        delay: 2.2,
        onComplete: () => {
            preloader.style.display = 'none';
            // Disparar animações do hero após preloader
            triggerHeroAnimations();
        }
    });
}

/* ===========================
   LENIS SMOOTH SCROLL
   =========================== */
function initLenis() {
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sincronizar Lenis com ScrollTrigger do GSAP
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                lenis.scrollTo(target, { offset: -80 });
            }
        });
    });
}

/* ===========================
   NAVBAR
   =========================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ===========================
   MOBILE MENU
   =========================== */
function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const menu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    let isOpen = false;

    toggle.addEventListener('click', () => {
        isOpen = !isOpen;
        toggle.classList.toggle('active', isOpen);
        menu.classList.toggle('translate-x-full', !isOpen);
        menu.classList.toggle('translate-x-0', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            isOpen = false;
            toggle.classList.remove('active');
            menu.classList.add('translate-x-full');
            menu.classList.remove('translate-x-0');
            document.body.style.overflow = '';
        });
    });
}

/* ===========================
   HERO ANIMATIONS
   =========================== */
let heroAnimationsTriggered = false;

function initHeroAnimations() {
    // Preparar elementos (escondidos inicialmente)
    gsap.set('.hero-badge', { opacity: 0, y: 30 });
    gsap.set('.hero-title', { opacity: 0, y: 60 });
    gsap.set('.hero-subtitle', { opacity: 0, y: 40 });
    gsap.set('.hero-buttons', { opacity: 0, y: 30 });
}

function triggerHeroAnimations() {
    if (heroAnimationsTriggered) return;
    heroAnimationsTriggered = true;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('.hero-badge', { opacity: 1, y: 0, duration: 0.8 })
      .to('.hero-title', { opacity: 1, y: 0, duration: 1 }, '-=0.4')
      .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
      .to('.hero-buttons', { opacity: 1, y: 0, duration: 0.8 }, '-=0.4');
}

/* ===========================
   SCROLL ANIMATIONS
   =========================== */
function initScrollAnimations() {
    // Texto revelado
    gsap.utils.toArray('.reveal-text').forEach(el => {
        gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                toggleActions: 'play none none none',
            }
        });
    });

    // Imagens reveladas
    gsap.utils.toArray('.reveal-img').forEach(el => {
        gsap.from(el, {
            scale: 0.92,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });
    });

    // Cards de estrutura
    gsap.utils.toArray('.structure-card').forEach((card, i) => {
        gsap.from(card, {
            y: 50,
            opacity: 0,
            duration: 0.7,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none none',
            }
        });
    });

    // Cards de ensino
    gsap.utils.toArray('.ensino-card').forEach((card, i) => {
        gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });
    });

    // Cards de notícia
    gsap.utils.toArray('.news-card').forEach((card, i) => {
        gsap.from(card, {
            y: 50,
            opacity: 0,
            duration: 0.7,
            delay: i * 0.12,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                toggleActions: 'play none none none',
            }
        });
    });

    // Items da galeria
    gsap.utils.toArray('.gallery-item').forEach((item, i) => {
        gsap.from(item, {
            scale: 0.85,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                toggleActions: 'play none none none',
            }
        });
    });

    // Stats container
    gsap.from('.stats-container', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.stats-container',
            start: 'top 90%',
            toggleActions: 'play none none none',
        }
    });
}

/* ===========================
   STAT COUNTERS
   =========================== */
function initStatCounters() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));

        ScrollTrigger.create({
            trigger: counter,
            start: 'top 90%',
            onEnter: () => {
                gsap.to(counter, {
                    innerText: target,
                    duration: 2,
                    ease: 'power2.out',
                    snap: { innerText: 1 },
                    onUpdate: function() {
                        counter.textContent = Math.round(parseFloat(counter.textContent));
                    }
                });
            },
            once: true
        });
    });
}

/* ===========================
   CURSOR PERSONALIZADO
   =========================== */
function initCustomCursor() {
    const dot = document.getElementById('cursor');
    const outline = document.getElementById('cursorOutline');

    if (!dot || !outline) return;

    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        gsap.set(dot, { x: mouseX, y: mouseY });
    });

    // Suavizar movimento do outline
    function animateOutline() {
        outlineX += (mouseX - outlineX) * 0.12;
        outlineY += (mouseY - outlineY) * 0.12;
        gsap.set(outline, { x: outlineX, y: outlineY });
        requestAnimationFrame(animateOutline);
    }
    animateOutline();

    // Efeito hover em elementos interativos
    const hoverElements = document.querySelectorAll('a, button, .structure-card, .news-card, .gallery-item, .ensino-card, input, textarea, select');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            dot.classList.add('hover');
            outline.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            dot.classList.remove('hover');
            outline.classList.remove('hover');
        });
    });
}

/* ===========================
   FORMULÁRIO DE CONTATO
   =========================== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const successMsg = document.getElementById('formSuccess');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simular envio
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin text-xs"></i> Enviando...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            successMsg.classList.remove('hidden');
            form.reset();

            // Esconder mensagem após 5 segundos
            setTimeout(() => {
                successMsg.classList.add('hidden');
            }, 5000);
        }, 2000);
    });
}

/* ===========================
   BOTÃO VOLTAR AO TOPO
   =========================== */
function initBackToTop() {
    const btn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ===========================
   PARTÍCULAS NO HERO (Canvas)
   =========================== */
function initCanvasParticles() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Criar partículas
    const particleCount = Math.min(80, Math.floor(window.innerWidth / 20));
    const colors = ['rgba(6, 214, 160, 0.4)', 'rgba(0, 201, 219, 0.3)', 'rgba(139, 92, 246, 0.25)', 'rgba(255, 107, 53, 0.2)', 'rgba(251, 191, 36, 0.2)'];

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 2 + 0.5,
            color: colors[Math.floor(Math.random() * colors.length)],
            pulseSpeed: Math.random() * 0.02 + 0.005,
            pulsePhase: Math.random() * Math.PI * 2,
        });
    }

    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, i) => {
            // Atualizar posição
            p.x += p.vx;
            p.y += p.vy;
            p.pulsePhase += p.pulseSpeed;

            // Wraparound
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            // Pulso
            const pulse = 1 + Math.sin(p.pulsePhase) * 0.4;
            const r = Math.max(0.1, p.radius * pulse);

            // Desenhar partícula
            ctx.beginPath();
            ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();

            // Conectar partículas próximas
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    const alpha = (1 - dist / 120) * 0.12;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(6, 214, 160, ${alpha})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        });

        animationId = requestAnimationFrame(drawParticles);
    }

    drawParticles();

    // Pausar quando não visível
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (!animationId) drawParticles();
            } else {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        });
    }, { threshold: 0.1 });

    observer.observe(canvas);
}

/* ===========================
   GALERIA HOVER PARALLAX
   =========================== */
function initGalleryHover() {
    const items = document.querySelectorAll('.gallery-item');

    items.forEach(item => {
        const img = item.querySelector('img');
        if (!img) return;

        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            gsap.to(img, {
                x: x * -15,
                y: y * -15,
                scale: 1.1,
                duration: 0.4,
                ease: 'power2.out',
            });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(img, {
                x: 0,
                y: 0,
                scale: 1,
                duration: 0.6,
                ease: 'power3.out',
            });
        });
    });
}