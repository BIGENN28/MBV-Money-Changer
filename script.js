// =========================================================
// PT. MITRA BASSIRE VALUTA (MBV) - INTERACTIVE SCRIPT
// =========================================================

let currentLang = 'id';

function toggleLanguage() {
    currentLang = currentLang === 'id' ? 'en' : 'id';
    const translatableEls = document.querySelectorAll('[data-id][data-en]');

    translatableEls.forEach(el => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
    });
}

function initScrollReveal() {
    const targets = document.querySelectorAll(
        '.section-header, .trust-item, .curr-card, .more-currencies-banner, .about-gallery, .about-content, .std-item, .location-wrapper'
    );

    targets.forEach(el => el.classList.add('reveal'));

    if (!('IntersectionObserver' in window)) {
        targets.forEach(el => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: '0px 0px -30px 0px'
        }
    );

    targets.forEach(el => observer.observe(el));
}

function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 24) {
            navbar.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.11)';
        } else {
            navbar.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.06)';
        }
    }, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initNavbarScroll();

    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }

    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
});
