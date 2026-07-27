// Vercel Analytics (enable when deploying with build step)
// import { inject } from "@vercel/analytics";
// inject();

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#home') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                document.querySelector('.hamburger')?.classList.remove('active');
                document.querySelector('.nav-links')?.classList.remove('open');
            }
        }
    });
});

// ===== HEADER SCROLL SHADOW =====
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== NAV HIGHLIGHTING =====
window.addEventListener('scroll', function () {
    let current = '';
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href').slice(1);
        link.classList.toggle('active', href === current);
    });
});

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks?.classList.toggle('open');
});

// ===== SCROLL REVEALS (Intersection Observer) =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.reveal, .reveal-fade, .reveal-scale, .stagger-children').forEach(el => {
    revealObserver.observe(el);
});

// ===== HORIZONTAL SCROLL - PROJECTS =====
const projectsSection = document.getElementById('projects');
const projectsSticky = projectsSection?.querySelector('.projects-sticky');
const projectsTrack = projectsSection?.querySelector('.projects-track');

function initProjectsScroll() {
    if (!projectsTrack || !projectsSticky || !projectsSection) return;

    const trackWidth = projectsTrack.scrollWidth;
    const viewportWidth = window.innerWidth;
    const padding = 32;
    const maxScroll = Math.max(0, trackWidth - viewportWidth + padding);

    projectsSection.style.height = `${maxScroll + window.innerHeight}px`;
}

function updateProjectsScroll() {
    if (!projectsTrack || !projectsSticky || !projectsSection) return;

    const rect = projectsSection.getBoundingClientRect();
    const scrollProgress = (-rect.top) / (rect.height - window.innerHeight);
    const clampedProgress = Math.min(1, Math.max(0, scrollProgress));

    const trackWidth = projectsTrack.scrollWidth;
    const viewportWidth = window.innerWidth;
    const padding = 32;
    const maxScroll = Math.max(0, trackWidth - viewportWidth + padding);

    projectsTrack.style.transform = `translateX(${-clampedProgress * maxScroll}px)`;
}

if (projectsSection) {
    initProjectsScroll();
    window.addEventListener('scroll', updateProjectsScroll);
    window.addEventListener('resize', () => {
        initProjectsScroll();
        updateProjectsScroll();
    });
}

console.log('%c✨ Welcome to your APM Portfolio!', 'color: #6abfb5; font-size: 16px; font-weight: bold;');
