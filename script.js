/**
 * ===================================================================
 * PORTFOLIO SCRIPT — SIDRA SHEENO
 * Professional Web Designer & Website Developer
 * Education: BS Computer Science — IBA University Sukkur
 * Location: Khairpur Mir's, Sindh, Pakistan
 * GitHub: https://github.com/SidraSheenoofficial
 * Direct Email: contactsidrasheeno@gmail.com
 * ===================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initTheme();
  initBackgroundCanvas();
  initTypewriter();
  initCardTilt();
  initNavigation();
  initProjectFilters();
  initProjectModal();
  initResumeModal();
  initContactForm();
  initBackToTop();
  updateFooterYear();
});

/* ==================== 1. CUSTOM CURSOR ==================== */
function initCustomCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function renderRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(renderRing);
  }
  renderRing();

  const hoverables = document.querySelectorAll('a, button, input, textarea, select, .card-3d, .filter-btn');
  hoverables.forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* ==================== 2. THEME SWITCHER ==================== */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  const savedTheme = localStorage.getItem('sidra-theme') || 'dark';
  document.body.setAttribute('data-theme', savedTheme);
  document.documentElement.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.body.setAttribute('data-theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('sidra-theme', newTheme);
  });
}

/* ==================== 3. AMBIENT BACKGROUND CANVAS ==================== */
function initBackgroundCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(Math.floor(window.innerWidth / 24), 45);

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 1.8 + 0.6;
      this.alpha = Math.random() * 0.4 + 0.15;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx = -this.vx;
      if (this.y < 0 || this.y > height) this.vy = -this.vy;
    }
    draw() {
      const isLight = document.body.getAttribute('data-theme') === 'light';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = isLight
        ? `rgba(37, 99, 235, ${this.alpha * 1.1})`
        : `rgba(45, 212, 191, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  let mouse = { x: -1000, y: -1000 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.body.getAttribute('data-theme') === 'light';

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isLight
            ? `rgba(37, 99, 235, ${0.14 * (1 - dist / 120)})`
            : `rgba(45, 212, 191, ${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      // Proximity to mouse
      const mdx = particles[i].x - mouse.x;
      const mdy = particles[i].y - mouse.y;
      const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mdist < 140) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = isLight
          ? `rgba(2, 132, 199, ${0.25 * (1 - mdist / 140)})`
          : `rgba(0, 245, 212, ${0.2 * (1 - mdist / 140)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
}

/* ==================== 4. TYPEWRITER EFFECT ==================== */
function initTypewriter() {
  const target = document.getElementById('typewriter');
  if (!target) return;

  const roles = [
    'Modern Web Designer',
    'Creative Website Developer',
    'UI/UX & Figma Enthusiast',
    'Responsive Frontend Specialist',
    'CS Student @ IBA University Sukkur'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 45;
    } else {
      target.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 1600; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400; // Pause before new word
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==================== 5. 3D CARD TILT & SPECULAR LIGHT ==================== */
function initCardTilt() {
  const tiltCards = document.querySelectorAll('[data-tilt]');
  if (!tiltCards.length) return;

  // Only enable on desktop pointer
  if (window.innerWidth <= 991 || window.matchMedia('(pointer: coarse)').matches) return;

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Subtle tilt rotation
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

/* ==================== 6. NAVIGATION & MOBILE MENU ==================== */
function initNavigation() {
  const header = document.getElementById('header');
  const navToggle = document.getElementById('nav-toggle');
  const navClose = document.getElementById('nav-close');
  const navMenu = document.getElementById('nav-menu');
  const navOverlay = document.getElementById('nav-overlay');
  const navLinks = document.querySelectorAll('.nav-link, .nav-menu-cta');

  // Header shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  function openMenu() {
    if (!navMenu) return;
    navMenu.classList.add('show-menu');
    if (navOverlay) navOverlay.classList.add('show-overlay');
    document.body.classList.add('nav-locked');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    if (!navMenu) return;
    navMenu.classList.remove('show-menu');
    if (navOverlay) navOverlay.classList.remove('show-overlay');
    document.body.classList.remove('nav-locked');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  }

  // Mobile menu toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      if (navMenu && navMenu.classList.contains('show-menu')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (navClose) navClose.addEventListener('click', closeMenu);
  if (navOverlay) navOverlay.addEventListener('click', closeMenu);

  // Close menu on link click
  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('show-menu')) {
      closeMenu();
    }
  });

  // Auto-close on resize back to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 991 && navMenu && navMenu.classList.contains('show-menu')) {
      closeMenu();
    }
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const observerOptions = {
    threshold: 0.25,
    rootMargin: '-80px 0px -20% 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.remove('active-link');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active-link');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((sec) => observer.observe(sec));
}

/* ==================== 7. PROJECT FILTERING ==================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');

        if (filterValue === 'all' || cardCategory === filterValue) {
          card.classList.remove('hide');
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.transition = 'all 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 40);
        } else {
          card.classList.add('hide');
        }
      });
    });
  });
}

/* ==================== 8. PROJECT DETAILS & MODAL VIEWER ==================== */
/**
 * HOW TO ADD / EDIT PROJECTS:
 * To add a new project:
 * 1. Add an entry to the `PROJECTS_DATA` object below with a unique id (e.g. 'p9').
 * 2. Add the corresponding `<article class="project-card" data-category="..." data-project-id="p9">` in `index.html`.
 * 3. Update title, category, description, features, tech, and liveUrl / githubUrl!
 */
const PROJECTS_DATA = {
  p1: {
    title: 'Aura Studios — Creative Agency Website',
    category: 'Agency Websites • Business',
    badge: 'Sample Concept Preview',
    description: 'A bespoke creative agency website template engineered to showcase portfolios, high-impact case studies, design services, and client inquiries. Features dark mode aesthetics, smooth typographic scale, and strategic call-to-actions.',
    features: [
      'Interactive Work Portfolio Grid',
      'Client Inquiry & Lead Generation Form',
      'Smooth CSS Micro-Interactions',
      'Optimized for Desktop, Tablet & Mobile',
      'Typography-First Visual Hierarchy',
      'Accessible WCAG Contrast Compliant'
    ],
    tech: ['HTML5', 'CSS3 / Flexbox', 'JavaScript', 'Figma Prototyping'],
    liveUrl: 'https://github.com/SidraSheenoofficial',
    githubUrl: 'https://github.com/SidraSheenoofficial',
    note: 'This is a sample design concept created to demonstrate agency website layout capabilities.'
  },
  p2: {
    title: 'Verdant Lux — E-Commerce Fashion Store',
    category: 'E-commerce Websites • Fashion & Clothing',
    badge: 'Sample Concept Preview',
    description: 'A contemporary e-commerce storefront for an eco-conscious luxury apparel brand. Includes responsive product cards, category filtering, slide-out shopping cart drawer, and optimized product detail layouts.',
    features: [
      'Interactive Product Catalog & Filters',
      'Slide-Out Shopping Cart Drawer',
      'Quick View Modal & Variant Selector',
      'Mobile-First Touch Friendly UI',
      'SEO-Friendly Product Markup',
      'Checkout Flow Wireframe'
    ],
    tech: ['Shopify Theme Architecture', 'Tailwind CSS', 'JavaScript', 'Responsive Grid'],
    liveUrl: 'https://github.com/SidraSheenoofficial',
    githubUrl: 'https://github.com/SidraSheenoofficial',
    note: 'E-commerce design concept demonstrating product catalog and shopping cart design.'
  },
  p3: {
    title: 'Apex Cloud — SaaS Product Landing Page',
    category: 'Landing Pages • SaaS & Tech',
    badge: 'Sample Concept Preview',
    description: 'A conversion-focused landing page for a cloud computing platform. Engineered with interactive monthly/annual pricing toggles, benefit cards, live feature showcases, and friction-free signup triggers.',
    features: [
      'Monthly / Annual Pricing Switcher',
      'Interactive Feature Comparison Table',
      'Social Proof & Testimonial Sliders',
      'Fast-Loading Optimized Hero Assets',
      'Lead Capture Form Validation',
      'FAQ Accordion Component'
    ],
    tech: ['HTML5', 'Modern CSS Grid', 'Vanilla JavaScript', 'Figma UI Design'],
    liveUrl: 'https://github.com/SidraSheenoofficial',
    githubUrl: 'https://github.com/SidraSheenoofficial',
    note: 'High-converting landing page layout designed for SaaS and software product launches.'
  },
  p4: {
    title: 'EduVerse Academy — Academic & Research Portal',
    category: 'Educational Websites • Academic',
    badge: 'Sample Concept Preview',
    description: 'An educational institution and university departmental portal. Features structured course syllabi, faculty directories, academic calendars, student resources, and lecture schedules with accessibility-first standards.',
    features: [
      'Categorized Course & Program Directory',
      'Faculty & Departmental Profiles',
      'Academic Event & Lecture Calendar',
      'Student Portal Navigation Wireframe',
      'Full Keyboard Navigability & Screen-Reader Support',
      'Downloadable Syllabus Modules'
    ],
    tech: ['React.js Components', 'Bootstrap 5', 'UI/UX Design', 'Semantic HTML5'],
    liveUrl: 'https://github.com/SidraSheenoofficial',
    githubUrl: 'https://github.com/SidraSheenoofficial',
    note: 'Educational portal architecture tailored for universities, academies, and student societies.'
  },
  p5: {
    title: 'Novafolio — Minimalist Developer Portfolio',
    category: 'Personal Portfolio Websites • Creative',
    badge: 'Sample Concept Preview',
    description: 'A minimalist personal portfolio template built for developers and UI/UX designers. Showcases technical skills, GitHub repositories, experience timelines, interactive modals, and sea-green dark mode elegance.',
    features: [
      'Dark / Light Mode Dual Theme Engine',
      'Ambient 3D Particle Canvas Background',
      '3D Tilt Card Perspective on Hover',
      'Interactive Project Filter Tabs',
      'Validated Contact Form & Toast Feedback',
      'Modular Codebase for Effortless Updates'
    ],
    tech: ['HTML5', 'CSS Variables', 'JavaScript', 'Three.js Particles'],
    liveUrl: 'https://github.com/SidraSheenoofficial',
    githubUrl: 'https://github.com/SidraSheenoofficial',
    note: 'Personal branding portfolio template for engineers, designers, and creatives.'
  },
  p6: {
    title: 'Velvet & Vine — Gourmet Restaurant Website',
    category: 'Restaurant Websites • Hospitality',
    badge: 'Sample Concept Preview',
    description: 'An inviting hospitality and dining website featuring seasonal food & wine menus, culinary chef stories, photo galleries, opening hours, and an integrated table reservation booking form.',
    features: [
      'Interactive Menu Categories (Appetizers, Mains, Drinks)',
      'Table Reservation Booking Modal',
      'Chef Backstory & Atmospheric Imagery',
      'Location Map & Hours Integration',
      'Responsive Mobile Menu Layout',
      'Special Offers Banner'
    ],
    tech: ['WordPress / Divi Concept', 'Custom CSS', 'JavaScript', 'Mobile UI'],
    liveUrl: 'https://github.com/SidraSheenoofficial',
    githubUrl: 'https://github.com/SidraSheenoofficial',
    note: 'Hospitality website concept showcasing digital menu and reservation flow.'
  },
  p7: {
    title: 'Strata Global — Corporate Consultancy Website',
    category: 'Corporate Websites • Business',
    badge: 'Sample Concept Preview',
    description: 'An authoritative corporate website designed for global management consulting and financial advisory firms. Highlights strategic practice areas, executive team leadership, white papers, and corporate inquiries.',
    features: [
      'Practice Area Breakdown & Services Overview',
      'Executive Leadership Bios',
      'Thought Leadership & White Paper Library',
      'Corporate Inquiry Contact Form',
      'Multilingual Readiness Structure',
      'Clean Professional Corporate Palette'
    ],
    tech: ['WordPress / Elementor', 'CSS Modules', 'JavaScript', 'SEO Architecture'],
    liveUrl: 'https://github.com/SidraSheenoofficial',
    githubUrl: 'https://github.com/SidraSheenoofficial',
    note: 'Corporate enterprise website design built for trust, credibility, and brand clarity.'
  },
  p8: {
    title: 'The Chronicle — Modern Editorial & Magazine',
    category: 'Blog & Magazine Websites • Editorial',
    badge: 'Sample Concept Preview',
    description: 'A modern online magazine and editorial publication. Features clean reading typography, featured article hero grids, author columns, reading time estimates, and newsletter subscription capture.',
    features: [
      'Multi-Column Editorial Hero Grid',
      'Estimated Reading Time & Author Cards',
      'Topic Tag Filtering (Tech, Design, Culture)',
      'Newsletter Subscription Modal',
      'Distraction-Free Article Reading Layout',
      'Social Share Micro-Buttons'
    ],
    tech: ['HTML5', 'CSS Grid', 'JavaScript', 'Figma Wireframing'],
    liveUrl: 'https://github.com/SidraSheenoofficial',
    githubUrl: 'https://github.com/SidraSheenoofficial',
    note: 'Editorial publication website concept prioritizing typography and reading comfort.'
  }
};

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const closeBtn = document.getElementById('modal-close');
  const triggers = document.querySelectorAll('.project-modal-trigger');

  if (!modal || !modalBody || !closeBtn) return;

  function openProject(projectId) {
    const data = PROJECTS_DATA[projectId];
    if (!data) return;

    modalBody.innerHTML = `
      <div class="modal-preview-hero preview-agency">
        <div class="modal-header-meta">
          <span class="modal-cat-tag">${data.category}</span>
          <span class="preview-badge-status"><i class="fa-solid fa-sparkles"></i> ${data.badge}</span>
        </div>
        <h2 class="modal-proj-title">${data.title}</h2>
        <p class="modal-proj-desc">${data.description}</p>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <h4 style="font-family: var(--font-heading); font-size: 1.15rem; color: var(--sea-green-400); margin-bottom: 0.85rem; display: flex; align-items: center; gap: 8px;">
          <i class="fa-solid fa-list-check"></i> Key Design & UX Features:
        </h4>
        <div class="modal-features-list">
          ${data.features.map(f => `<div class="modal-feature-item"><i class="fa-solid fa-circle-check"></i> <span>${f}</span></div>`).join('')}
        </div>
      </div>

      <div style="margin-bottom: 1.75rem;">
        <h4 style="font-family: var(--font-heading); font-size: 1.15rem; color: var(--sea-green-400); margin-bottom: 0.75rem;">
          <i class="fa-solid fa-code"></i> Technologies & Tools Used:
        </h4>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
          ${data.tech.map(t => `<span class="tech-badge">${t}</span>`).join('')}
        </div>
      </div>

      <div style="background: var(--sea-green-light-glow); border: 1px dashed var(--sea-green-400); border-radius: var(--radius-sm); padding: 0.95rem 1.25rem; margin-bottom: 1.75rem; font-size: 0.86rem; color: var(--text-secondary);">
        <i class="fa-solid fa-circle-info" style="color: var(--sea-green-400); margin-right: 6px;"></i>
        ${data.note}
      </div>

      <div class="modal-actions-bar">
        <a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          <i class="fa-brands fa-github"></i>
          <span>Inspect Source on GitHub</span>
        </a>
        <a href="#contact" class="btn btn-secondary btn-sm" onclick="document.getElementById('project-modal').classList.remove('is-open');">
          <i class="fa-regular fa-paper-plane"></i>
          <span>Discuss Similar Project</span>
        </a>
      </div>
    `;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-project-id');
      openProject(id);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

/* ==================== 8.5. RESUME MODAL & PRINT HANDLER ==================== */
function initResumeModal() {
  const modal = document.getElementById('resume-modal');
  const closeBtn = document.getElementById('resume-modal-close');
  const printBtn = document.getElementById('resume-print-btn');
  const triggers = document.querySelectorAll('.resume-trigger');

  if (!modal) return;

  function openResume(e) {
    if (e) e.preventDefault();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeResume() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', openResume);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeResume);
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeResume();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeResume();
    }
  });
}

/* ==================== 9. CONTACT FORM VALIDATION ==================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const submitBtn = document.getElementById('submit-btn');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const subjectError = document.getElementById('subject-error');
  const messageError = document.getElementById('message-error');

  function clearErrors() {
    [nameError, emailError, subjectError, messageError].forEach((el) => {
      if (el) el.textContent = '';
    });
    [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
      if (input) input.classList.remove('is-invalid');
    });
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    let isValid = true;

    // Validate Name
    if (!nameInput.value.trim()) {
      nameError.textContent = 'Please enter your name.';
      nameInput.classList.add('is-invalid');
      isValid = false;
    } else if (nameInput.value.trim().length < 2) {
      nameError.textContent = 'Name must be at least 2 characters.';
      nameInput.classList.add('is-invalid');
      isValid = false;
    }

    // Validate Email
    if (!emailInput.value.trim()) {
      emailError.textContent = 'Please enter your email address.';
      emailInput.classList.add('is-invalid');
      isValid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
      emailError.textContent = 'Please enter a valid email address.';
      emailInput.classList.add('is-invalid');
      isValid = false;
    }

    // Validate Subject
    if (!subjectInput.value) {
      subjectError.textContent = 'Please select a website project category.';
      subjectInput.classList.add('is-invalid');
      isValid = false;
    }

    // Validate Message
    if (!messageInput.value.trim()) {
      messageError.textContent = 'Please enter your message or project requirements.';
      messageInput.classList.add('is-invalid');
      isValid = false;
    } else if (messageInput.value.trim().length < 10) {
      messageError.textContent = 'Message should be at least 10 characters.';
      messageInput.classList.add('is-invalid');
      isValid = false;
    }

    if (!isValid) return;

    // Set submitting state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    const clientName = nameInput.value.trim();
    const clientEmail = emailInput.value.trim();
    const clientSubject = subjectInput.value;
    const clientMessage = messageInput.value.trim();

    // Send real message via FormSubmit AJAX service directly to contactsidrasheeno@gmail.com
    fetch('https://formsubmit.co/ajax/contactsidrasheeno@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        Name: clientName,
        Email: clientEmail,
        _replyto: clientEmail,
        Project_Category: clientSubject,
        Message: clientMessage,
        _subject: `New Website Inquiry: ${clientSubject} from ${clientName}`,
        _template: 'table',
        _captcha: 'false'
      })
    })
      .then((res) => {
        if (!res.ok) throw new Error('Service response error');
        return res.json();
      })
      .then((data) => {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;

        showToast(
          `Thank you, ${clientName}! Your message has been sent directly to contactsidrasheeno@gmail.com.`,
          'success'
        );

        form.reset();
      })
      .catch(() => {
        // Fallback: If offline or blocked by browser extensions, open direct mailto draft
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;

        showToast(
          `Opening your email client to send directly to contactsidrasheeno@gmail.com...`,
          'success'
        );

        const mailtoUrl = `mailto:contactsidrasheeno@gmail.com?subject=${encodeURIComponent(
          clientSubject + ' - ' + clientName
        )}&body=${encodeURIComponent(
          'Name: ' + clientName + '\nEmail: ' + clientEmail + '\n\nMessage:\n' + clientMessage
        )}`;

        setTimeout(() => {
          window.location.href = mailtoUrl;
        }, 600);
      });
  });

  // Real-time input clearing
  [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      input.classList.remove('is-invalid');
      const errEl = document.getElementById(`${input.id}-error`);
      if (errEl) errEl.textContent = '';
    });
  });
}

/* ==================== 10. TOAST NOTIFICATIONS ==================== */
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icon = type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-exclamation';

  toast.innerHTML = `
    <i class="${icon}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(15px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 5000);
}

/* ==================== 11. BACK TO TOP ==================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.style.opacity = '1';
      backToTopBtn.style.pointerEvents = 'auto';
    } else {
      backToTopBtn.style.opacity = '0.5';
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==================== 12. DYNAMIC FOOTER YEAR ==================== */
function updateFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
