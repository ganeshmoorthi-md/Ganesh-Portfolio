/* ==========================================================
   GANESH — Portfolio JavaScript
   Navigation · Scroll Reveal · Smooth Interactions
   ========================================================== */

(function () {
    'use strict';

    /* ---------- DOM REFERENCES ---------- */
    const navbar     = document.getElementById('navbar');
    const hamburger  = document.getElementById('hamburger');
    const navLinks   = document.getElementById('nav-links');
    const scrollTop  = document.getElementById('scrollTop');
    const allLinks   = document.querySelectorAll('.nav-link');
    const sections   = document.querySelectorAll('section[id]');

    /* ---------- MOBILE MENU TOGGLE ---------- */
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
    });

    // Close menu when a nav link is clicked
    allLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });

    /* ---------- NAVBAR SCROLL EFFECT ---------- */
    function handleScroll() {
        const scrollY = window.scrollY;

        // Navbar solid background on scroll
        navbar.classList.toggle('scrolled', scrollY > 50);

        // Scroll-to-top button visibility
        scrollTop.classList.toggle('visible', scrollY > 400);

        // Active nav link based on scroll position
        let currentSection = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (scrollY >= top) {
                currentSection = section.getAttribute('id');
            }
        });

        allLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    /* ---------- SCROLL TO TOP ---------- */
    scrollTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ---------- SCROLL REVEAL ANIMATION ---------- */
    const revealTargets = [
        '.section-label',
        '.section-heading',
        '.section-subtitle',
        '.about-text p',
        '.highlight-card',
        '.skill-card',
        '.featured-project',
        '.timeline-item',
        '.contact-card',
        '.contact-cta'
    ];

    // Build the list of elements to reveal
    const reveals = [];
    revealTargets.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('reveal');
            reveals.push(el);
        });
    });

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Stagger animation for sibling cards
                    const el = entry.target;
                    const parent = el.parentElement;
                    if (parent) {
                        const siblings = Array.from(parent.querySelectorAll(':scope > .reveal'));
                        const index = siblings.indexOf(el);
                        if (index > 0) {
                            el.style.transitionDelay = (index * 0.08) + 's';
                        }
                    }
                    el.classList.add('revealed');
                    revealObserver.unobserve(el);
                }
            });
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(el => revealObserver.observe(el));

})();

