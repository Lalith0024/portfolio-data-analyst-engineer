/* ════════════════════════════════════════════
   LALITHENDRA KASULA — Portfolio v2 Script
════════════════════════════════════════════ */

// ── Custom cursor ──
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

if (dot && ring) {
    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx + 'px';
        dot.style.top = my + 'px';
    });

    // Lag ring behind cursor
    (function animateRing() {
        rx += (mx - rx) * 0.12;
        ry += (my - ry) * 0.12;
        ring.style.left = rx + 'px';
        ring.style.top = ry + 'px';
        requestAnimationFrame(animateRing);
    })();

    // Grow ring on hoverable elements
    const hoverEls = document.querySelectorAll('a, button, .project-item, .bento-card, .c-card, .vis-card');
    hoverEls.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
}

// ── Navbar scroll ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Mobile menu ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('nav-active');
    hamburger.setAttribute('aria-expanded', open);
    // Animate hamburger → X
    const spans = hamburger.querySelectorAll('span');
    if (open) {
        spans[0].style.transform = 'translateY(9px) rotate(45deg)';
        spans[1].style.transform = 'translateY(-9px) rotate(-45deg)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.transform = '';
    }
});

document.querySelectorAll('.nav-links li a').forEach(a => {
    a.addEventListener('click', () => {
        navLinks.classList.remove('nav-active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.transform = '';
    });
});

// ── Smooth scroll (no hash in URL) ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const id = this.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
    });
});

// ── Active nav link on scroll ──
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navItems.forEach(a => a.classList.remove('active'));
            const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
            if (active) active.classList.add('active');
        }
    });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// ── Reveal-up animations via IntersectionObserver ──
const revealEls = document.querySelectorAll('.reveal-up');
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// ── Bar chart "grow" animation ──
const bars = document.querySelectorAll('.bar');
const barObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, { threshold: 0.5 });

bars.forEach(b => barObserver.observe(b));

// ── Spark bar animation ──
// triggered by reveal-up parent coming in-view

// ── Count-up animation for stats ──
function countUp(el) {
    const target = +el.dataset.target;
    const suffix = target === 100 ? '%' : '+';
    const dur = 1200;
    const step = 16;
    const inc = target / (dur / step);
    let current = 0;

    const timer = setInterval(() => {
        current += inc;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = Math.floor(current) + suffix;
    }, step);
}

const statNums = document.querySelectorAll('.stat-num[data-target]');
const statObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            countUp(entry.target);
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNums.forEach(el => statObserver.observe(el));

// ── Marquee pause on hover ──
const marqueeInner = document.querySelector('.marquee-inner');
if (marqueeInner) {
    const track = document.querySelector('.marquee-track');
    track.addEventListener('mouseenter', () => marqueeInner.style.animationPlayState = 'paused');
    track.addEventListener('mouseleave', () => marqueeInner.style.animationPlayState = 'running');
}

// ── Subtle parallax on hero accent shapes ──
document.addEventListener('mousemove', e => {
    const accents = document.querySelectorAll('.hero-accent');
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    accents.forEach((a, i) => {
        const factor = [18, 10, 6][i] || 8;
        a.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
    });
});

// ── Donut ring animate on scroll ──
const donutCircle = document.querySelector('.donut-svg circle:last-child');
if (donutCircle) {
    const donutObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            donutCircle.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.16,1,0.3,1) .3s';
            donutObserver.disconnect();
        }
    }, { threshold: 0.5 });
    const vc3 = document.querySelector('.vc3');
    if (vc3) donutObserver.observe(vc3);
}

// ── Spark fills: trigger when hero visual in view ──
const heroVisual = document.querySelector('.hero-visual');
if (heroVisual) {
    const hvObs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            document.querySelectorAll('.spark-fill').forEach(sf => {
                sf.style.transition = 'width 1s cubic-bezier(0.16,1,0.3,1) .5s';
            });
            hvObs.disconnect();
        }
    });
    hvObs.observe(heroVisual);
}