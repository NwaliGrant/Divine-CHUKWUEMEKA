/* ============================================================
   script.js — Complete Global JavaScript (GSAP + Interactions)
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ---------- PRELOADER ----------
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', function () {
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 600);
        });
        // fallback
        setTimeout(() => {
            if (!preloader.classList.contains('hidden')) {
                preloader.classList.add('hidden');
            }
        }, 3000);
    }

    // ---------- SCROLL PROGRESS ----------
    const progressBar = document.querySelector('.scroll-progress-bar');
    window.addEventListener('scroll', function () {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        if (progressBar) {
            progressBar.style.width = progress + '%';
        }
    });

    // ---------- BACK TO TOP ----------
    const backToTop = document.querySelector('.back-to-top');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ---------- NAVIGATION ----------
    const header = document.getElementById('siteHeader');
    const hamburger = document.getElementById('hamburger');
    const navList = document.querySelector('.nav-list');

    // Scroll shadow
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Hamburger toggle
    if (hamburger && navList) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navList.classList.toggle('open');
        });

        // Close on link click (mobile)
        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function () {
                hamburger.classList.remove('active');
                navList.classList.remove('open');
            });
        });
    }

    // ---------- CUSTOM CURSOR ----------
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');

    if (cursorDot && cursorRing) {
        document.addEventListener('mousemove', function (e) {
            const x = e.clientX;
            const y = e.clientY;
            cursorDot.style.left = x + 'px';
            cursorDot.style.top = y + 'px';
            cursorRing.style.left = x + 'px';
            cursorRing.style.top = y + 'px';
        });

        // Hover effect on interactive elements
        const interactive = document.querySelectorAll('a, button, .btn, .timeline-card, .topic-card, .gallery-item');
        interactive.forEach(el => {
            el.addEventListener('mouseenter', function () {
                cursorRing.style.width = '60px';
                cursorRing.style.height = '60px';
                cursorRing.style.borderColor = 'var(--primary)';
                cursorDot.style.width = '10px';
                cursorDot.style.height = '10px';
            });
            el.addEventListener('mouseleave', function () {
                cursorRing.style.width = '40px';
                cursorRing.style.height = '40px';
                cursorRing.style.borderColor = 'rgba(106,47,24,0.25)';
                cursorDot.style.width = '6px';
                cursorDot.style.height = '6px';
            });
        });

        // Hide cursor on touch devices
        if ('ontouchstart' in window) {
            cursorDot.style.display = 'none';
            cursorRing.style.display = 'none';
        }
    }

    // ---------- ANIMATED COUNTERS ----------
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-count'));
                    let current = 0;
                    const increment = Math.ceil(target / 60);
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        entry.target.textContent = current + (target > 100 ? '+' : '');
                    }, 30);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(counter => observer.observe(counter));
    }

    // ---------- GSAP + SCROLLTRIGGER ----------
    gsap.registerPlugin(ScrollTrigger);

    // --- Hero animations (on load) ---
    const heroTL = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTL
        .from('.hero-title-line', { opacity: 0, y: 60, stagger: 0.12, duration: 1.2 })
        .from('.hero-subtitle-wrap p', { opacity: 0, y: 30, stagger: 0.08, duration: 0.8 }, '-=0.6')
        .from('.hero-badge', { opacity: 0, y: 20, duration: 0.6 }, '-=0.8')
        .from('.hero-cta .btn', { opacity: 0, y: 20, stagger: 0.1, duration: 0.6 }, '-=0.4')
        .from('.hero-stats', { opacity: 0, y: 30, duration: 0.8 }, '-=0.3')
        .from('.hero-image-wrapper', { opacity: 0, scale: 0.92, duration: 1.2, ease: 'power2.out' }, '-=1.2')
        .from('.floating-blob', { opacity: 0, scale: 0.6, stagger: 0.2, duration: 1 }, '-=0.8');

    // --- Fade-up for sections (general) ---
    gsap.utils.toArray('.about-preview, .research-card, .quote-section, .cta-card, .timeline-card, .edu-item, .topic-card, .gallery-item, .contact-grid, .map-placeholder').forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power3.out'
        });
    });

    // --- Stagger children inside grids ---
    gsap.utils.toArray('.topics-grid .topic-card, .gallery-grid .gallery-item, .timeline .timeline-item').forEach((el, i) => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el.closest('.topics-grid, .gallery-grid, .timeline'),
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 40,
            stagger: 0.08,
            duration: 0.8,
            ease: 'power2.out'
        });
    });

    // --- Subtle parallax for hero image (no opacity/scale change) ---
    // The portrait now stays fully visible while scrolling
    gsap.to('.hero-image-wrapper', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: 20,
        ease: 'none'
    });

    // ---------- SMOOTH SCROLL FOR NAV LINKS (if same page anchors) ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    console.log('✨ Divine CHUKWUEMEKA — website ready.');
});
