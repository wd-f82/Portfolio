/* ═══════════════════════════════════════════════════════════
   PORTFOLIO — script.js
   Handles: navigation, scroll animations, skill bars,
            hero particles, contact form, and toast
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────
     1. ELEMENT REFERENCES
     ────────────────────────────── */
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const navLinks    = document.getElementById('navLinks');
  const allNavLinks = document.querySelectorAll('.nav-link');
  const sections    = document.querySelectorAll('.section, .hero');
  const reveals     = document.querySelectorAll('.reveal');
  const skillBars   = document.querySelectorAll('.skill-bar-fill');
  const contactForm = document.getElementById('contactForm');
  const toast       = document.getElementById('toast');

  /* ──────────────────────────────
     2. MOBILE HAMBURGER MENU
     ────────────────────────────── */
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  /* ──────────────────────────────
     3. NAVBAR SCROLL EFFECTS
     ────────────────────────────── */
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    // Add "scrolled" class for shrunk / opaque navbar
    navbar.classList.toggle('scrolled', currentScroll > 60);

    lastScroll = currentScroll;
  }, { passive: true });

  /* ──────────────────────────────
     4. ACTIVE NAV-LINK ON SCROLL
     ────────────────────────────── */
  const observerNav = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        allNavLinks.forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, {
    rootMargin: '-40% 0px -55% 0px',  // trigger roughly in the middle of viewport
  });

  sections.forEach(sec => observerNav.observe(sec));

  /* ──────────────────────────────
     5. SCROLL-REVEAL ANIMATION
     ────────────────────────────── */
  const observerReveal = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Honour data-delay attribute for staggered reveals
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, Number(delay));
        observerReveal.unobserve(entry.target);  // animate only once
      }
    });
  }, {
    threshold: 0.15,
  });

  reveals.forEach(el => observerReveal.observe(el));

  /* ──────────────────────────────
     6. SKILL BAR ANIMATION
     ────────────────────────────── */
  const observerSkills = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetWidth = bar.getAttribute('data-width');
        // Small delay so the card reveal plays first
        setTimeout(() => {
          bar.style.width = targetWidth + '%';
          bar.classList.add('animated');
        }, 400);
        observerSkills.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  skillBars.forEach(bar => observerSkills.observe(bar));

  /* ──────────────────────────────
     7. HERO FLOATING PARTICLES
     ────────────────────────────── */
  const particlesContainer = document.getElementById('heroParticles');
  const PARTICLE_COUNT = 30;
  const palette = ['#023047', '#fb8500', '#219ebc', '#8ecae6', '#ffb703'];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 10 + 4;             // 4-14 px
    const x    = Math.random() * 100;                 // 0-100 %
    const y    = Math.random() * 100;                 // 0-100 %
    const dur  = Math.random() * 6 + 4;              // 4-10 s
    const color = palette[Math.floor(Math.random() * palette.length)];

    Object.assign(p.style, {
      width:              `${size}px`,
      height:             `${size}px`,
      left:               `${x}%`,
      top:                `${y}%`,
      background:         color,
      animationDuration:  `${dur}s`,
      animationDelay:     `${Math.random() * dur}s`,
    });
    particlesContainer.appendChild(p);
  }

  /* ──────────────────────────────
     8. CONTACT FORM HANDLING
     ────────────────────────────── */
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic front-end validation (HTML5 required attrs do most of the work)
    const name    = contactForm.elements.name.value.trim();
    const email   = contactForm.elements.email.value.trim();
    const subject = contactForm.elements.subject.value.trim();
    const message = contactForm.elements.message.value.trim();

    if (!name || !email || !subject || !message) return;

    // Simulate submission (no backend)
    showToast();
    contactForm.reset();
  });

  /* ──────────────────────────────
     9. TOAST NOTIFICATION
     ────────────────────────────── */
  function showToast() {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  }

  /* ──────────────────────────────
     10. SMOOTH SCROLL POLYFILL
         (for Safari < 15.4)
     ────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
