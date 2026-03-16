/**
 * Global Script — LSC Portfolio
 * Enhanced with: smooth cursor, scroll reveal, page transitions,
 * parallax, magnetic buttons, tilt cards, noise overlay
 */

// ─── CUSTOM CURSOR ───────────────────────────────────────────────────
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

if (cursorDot && cursorRing) {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    });

    function animateRing() {
        ringX += (mouseX - ringX - 18) * 0.12;
        ringY += (mouseY - ringY - 18) * 0.12;
        cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
        requestAnimationFrame(animateRing);
    }
    animateRing();

    // Cursor state on interactive elements
    document.querySelectorAll('a, button, .project-card, .cert-card, .contact-card, input, textarea').forEach(el => {
        el.addEventListener('mouseenter', () => cursorRing.classList.add('hovered'));
        el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovered'));
    });
}

// ─── SCROLL PROGRESS BAR ─────────────────────────────────────────────
const scrollProgress = document.getElementById('scrollProgress');
if (scrollProgress) {
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        scrollProgress.style.width = (scrolled * 100) + '%';
    });
}

// ─── NAV HIDE/SHOW ON SCROLL ─────────────────────────────────────────
const mainNav = document.getElementById('mainNav');
if (mainNav) {
    let lastScrollY = 0;

    window.addEventListener('scroll', () => {
        const current = window.scrollY;

        if (current > lastScrollY && current > 80) {
            mainNav.classList.add('nav-hidden');
        } else {
            mainNav.classList.remove('nav-hidden');
        }

        if (current > 20) mainNav.classList.add('scrolled');
        else mainNav.classList.remove('scrolled');

        lastScrollY = current;
    });
}

// ─── ACTIVE NAV LINK ─────────────────────────────────────────────────
(function () {
    /**
     * Normalize a page name for comparison.
     * Strips the .html extension and trailing slashes so that
     * "about.html", "about", and "about/" all resolve to "about".
     * An empty string or "/" maps to "index" (the home page).
     */
    function normalizePage(raw) {
        return (raw || '')
            .split('/').pop()          // take the last path segment
            .replace(/\.html$/, '')    // remove .html extension
            .replace(/\/$/, '')        // remove any trailing slash
            || 'index';               // empty = home page
    }

    // Current page — works for both:
    //   Local:   /C:/WDFOL%20PORTFOLIO/about.html  → "about"
    //   Netlify: /about  or  /about/               → "about"
    //   Netlify: /                                  → "index"
    const currentPage = normalizePage(window.location.pathname);

    // ── Pill nav (.pill-nav .nav-item) ──
    document.querySelectorAll('.pill-nav .nav-item').forEach(item => {
        const itemPage = normalizePage(item.getAttribute('data-page') || item.getAttribute('href') || '');
        if (itemPage === currentPage) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // ── Top nav (.nav-links a) — kept for any page that still uses it ──
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkPage = normalizePage(link.getAttribute('href') || '');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
})();

// ─── SCROLL REVEAL ───────────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');

            // Trigger skill bars if inside revealed element
            entry.target.querySelectorAll('.bar-fill[data-width]').forEach(bar => {
                setTimeout(() => { bar.style.width = bar.dataset.width + '%'; }, 200);
            });
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Trigger elements already in view on page load
setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
            el.classList.add('is-visible');
        }
    });
}, 120);

// ─── SKILL BAR ANIMATION (direct observer) ──────────────────────────
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.bar-fill[data-width]').forEach((bar, i) => {
                setTimeout(() => {
                    bar.style.width = bar.dataset.width + '%';
                }, i * 100 + 200);
            });
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.skill-group').forEach(el => skillObserver.observe(el));

// ─── PAGE TRANSITIONS ────────────────────────────────────────────────
const pageTransition = document.getElementById('pageTransition');

document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (
        href &&
        !href.startsWith('#') &&
        !href.startsWith('http') &&
        !href.startsWith('mailto') &&
        !href.startsWith('javascript') &&
        !link.hasAttribute('target')
    ) {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            if (pageTransition) pageTransition.classList.add('entering');
            setTimeout(() => window.location.href = href, 500);
        });
    }
});

// ─── MAGNETIC BUTTON EFFECT ──────────────────────────────────────────
document.querySelectorAll('.btn, .btn-primary, .btn-ghost, .btn-submit, .btn-resume').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
    });
});

// ─── CARD TILT EFFECT ────────────────────────────────────────────────
document.querySelectorAll('.project-card, .cert-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-10px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        // Restore transition after tilt reset
    });
});

// ─── LIGHTBOX (for portfolio images) ────────────────────────────────
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

if (lightbox) {
    document.querySelectorAll('.project-img').forEach(el => {
        el.style.cursor = 'zoom-in';
        el.addEventListener('click', () => {
            const img = el.querySelector('img');
            if (img) {
                lightboxImg.src = img.src;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
}

// ─── PARALLAX HERO PROFILE ───────────────────────────────────────────
const heroProfile = document.querySelector('.hero-profile');
if (heroProfile) {
    window.addEventListener('scroll', () => {
        const offset = window.scrollY * 0.15;
        heroProfile.style.transform = `translateY(${offset}px)`;
    });
}

// ─── TYPING CURSOR ON HERO QUOTE ─────────────────────────────────────
const heroQuote = document.querySelector('.hero-quote');
if (heroQuote) {
    const originalText = heroQuote.textContent;
    heroQuote.textContent = '';
    heroQuote.style.borderRight = '2px solid rgba(220,0,0,0.7)';
    heroQuote.style.display = 'inline-block';
    heroQuote.style.animation = 'none';

    let i = 0;
    const typeInterval = setInterval(() => {
        if (i < originalText.length) {
            heroQuote.textContent += originalText[i];
            i++;
        } else {
            clearInterval(typeInterval);
            // Blinking cursor after typing done
            heroQuote.style.animation = 'blinkCaret 1.2s step-end infinite';
        }
    }, 60);
}

// CSS for blinking caret (injected)
const styleEl = document.createElement('style');
styleEl.textContent = `
    @keyframes blinkCaret {
        0%, 100% { border-right-color: rgba(220,0,0,0.7); }
        50% { border-right-color: transparent; }
    }
`;
document.head.appendChild(styleEl);

/**
 * animations.js — LSC Portfolio
 * Scroll Reveal Engine
 * Works alongside existing script.js — does NOT replace it.
 * ─────────────────────────────────────────────────────────────
 * Features:
 *  • [data-reveal] scroll reveal (all directions + scale + flip)
 *  • [data-reveal-group] auto-stagger children
 *  • .footer-reveal stagger for footer columns
 *  • .hero-seq immediate play on DOMContentLoaded
 *  • Skill bar [data-width] animation on scroll
 *  • Section border-top line wipe (.line-reveal)
 *  • Respects prefers-reduced-motion
 * ─────────────────────────────────────────────────────────────
 */

(function () {
    'use strict';

    /* ── Respect reduced motion ── */
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ══════════════════════════════════════════
       1. HERO SEQUENCE — play immediately on load
    ══════════════════════════════════════════ */
    function initHeroSequence() {
        const heroSeqEls = document.querySelectorAll('.hero-seq');
        if (!heroSeqEls.length) return;

        requestAnimationFrame(() => {
            heroSeqEls.forEach(el => el.classList.add('play'));
        });
    }

    /* ══════════════════════════════════════════
       2. SCROLL REVEAL — [data-reveal] elements
    ══════════════════════════════════════════ */
    function initScrollReveal() {
        const revealEls = document.querySelectorAll('[data-reveal]');
        if (!revealEls.length) return;

        if (prefersReduced) {
            revealEls.forEach(el => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target); // fire once
                }
            });
        }, {
            threshold: 0.08,
            rootMargin: '0px 0px -40px 0px'
        });

        revealEls.forEach(el => observer.observe(el));

        // Trigger elements already in view
        setTimeout(() => {
            revealEls.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight - 20) {
                    el.classList.add('is-visible');
                    observer.unobserve(el);
                }
            });
        }, 100);
    }

    /* ══════════════════════════════════════════
       3. GROUP STAGGER — [data-reveal-group]
    ══════════════════════════════════════════ */
    function initGroupReveal() {
        const groups = document.querySelectorAll('[data-reveal-group]');
        if (!groups.length) return;

        if (prefersReduced) {
            groups.forEach(g => g.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.06,
            rootMargin: '0px 0px -30px 0px'
        });

        groups.forEach(g => observer.observe(g));

        setTimeout(() => {
            groups.forEach(g => {
                const rect = g.getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                    g.classList.add('is-visible');
                    observer.unobserve(g);
                }
            });
        }, 100);
    }

    /* ══════════════════════════════════════════
       4. FOOTER REVEAL — .footer-reveal children
    ══════════════════════════════════════════ */
    function initFooterReveal() {
        const footerEls = document.querySelectorAll('.footer-reveal');
        if (!footerEls.length) return;

        if (prefersReduced) {
            footerEls.forEach(el => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });

        footerEls.forEach(el => observer.observe(el));
    }

    /* ══════════════════════════════════════════
       5. SKILL BARS — [data-width] inside .bar-fill
    ══════════════════════════════════════════ */
    function initSkillBars() {
        const bars = document.querySelectorAll('.bar-fill[data-width]');
        if (!bars.length) return;

        if (prefersReduced) {
            bars.forEach(bar => {
                bar.style.setProperty('--bar-width', bar.dataset.width + '%');
                bar.classList.add('animated');
            });
            return;
        }

        // Set CSS variable for each bar
        bars.forEach(bar => {
            bar.style.setProperty('--bar-width', bar.dataset.width + '%');
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const barsInGroup = entry.target.querySelectorAll('.bar-fill[data-width]');
                    barsInGroup.forEach((bar, i) => {
                        setTimeout(() => bar.classList.add('animated'), i * 120 + 150);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        document.querySelectorAll('.skill-group').forEach(group => observer.observe(group));
    }

    /* ══════════════════════════════════════════
       6. LINE REVEAL — .line-reveal decorative lines
    ══════════════════════════════════════════ */
    function initLineReveal() {
        const lines = document.querySelectorAll('.line-reveal');
        if (!lines.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        lines.forEach(line => observer.observe(line));
    }

    /* ══════════════════════════════════════════
       7. SECTION BORDER ACCENT — wipe-in left border
       Targets section::before pseudo borders via class
    ══════════════════════════════════════════ */
    function initSectionEnter() {
        const sections = document.querySelectorAll('section:not([data-no-enter])');
        if (!sections.length || prefersReduced) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('section-entered');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.04 });

        sections.forEach(s => observer.observe(s));
    }

    /* ══════════════════════════════════════════
       8. EXISTING .reveal COMPATIBILITY LAYER
       Keeps all existing .reveal classes working
       while the new system runs alongside
    ══════════════════════════════════════════ */
    function initLegacyReveal() {
        const legacyEls = document.querySelectorAll('.reveal:not([data-reveal])');
        if (!legacyEls.length) return;

        if (prefersReduced) {
            legacyEls.forEach(el => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.06,
            rootMargin: '0px 0px -30px 0px'
        });

        legacyEls.forEach(el => observer.observe(el));

        setTimeout(() => {
            legacyEls.forEach(el => {
                if (el.getBoundingClientRect().top < window.innerHeight) {
                    el.classList.add('is-visible');
                    observer.unobserve(el);
                }
            });
        }, 100);
    }

    /* ══════════════════════════════════════════
       9. SMOOTH ANCHOR SCROLL
    ══════════════════════════════════════════ */
    function initSmoothAnchors() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const target = document.querySelector(anchor.getAttribute('href'));
                if (!target) return;
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
    }

    /* ══════════════════════════════════════════
       10. STAGGER INJECT — auto-applies reveal-delay
       to siblings inside .auto-stagger wrappers
    ══════════════════════════════════════════ */
    function initAutoStagger() {
        document.querySelectorAll('.auto-stagger').forEach(parent => {
            const children = parent.querySelectorAll('[data-reveal]');
            children.forEach((child, i) => {
                if (!child.hasAttribute('data-reveal-delay')) {
                    child.setAttribute('data-reveal-delay', Math.min(i + 1, 6));
                }
            });
        });
    }

    /* ══════════════════════════════════════════
       INIT — run everything on DOM ready
    ══════════════════════════════════════════ */
    function init() {
        initAutoStagger();
        initHeroSequence();
        initScrollReveal();
        initGroupReveal();
        initFooterReveal();
        initSkillBars();
        initLineReveal();
        initSectionEnter();
        initLegacyReveal();
        initSmoothAnchors();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();