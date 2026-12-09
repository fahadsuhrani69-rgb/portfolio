/* ==========================================================================
   Rehan Shabir — Portfolio Interactive Scripts
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Editable Project Details Data (Customize here when adding projects)
     ------------------------------------------------------------------------ */
  const PROJECTS_DATA = {
    ml: {
      category: 'Machine Learning Projects',
      title: 'Predictive Modeling & Classification Suite',
      description:
        'A modular Machine Learning project template structured for end-to-end supervised learning experiments. It covers dataset loading, missing-value handling, feature scaling, train/test splitting, and comparing Scikit-learn classifiers and regressors using reproducible evaluation metrics.',
      image: 'assets/images/project-ml.jpg',
      stack: ['Python', 'Scikit-learn', 'NumPy', 'Pandas'],
      repoUrl: 'https://github.com/'
    },
    ai: {
      category: 'AI-Based Applications',
      title: 'Intelligent Assistant & Smart Decision App',
      description:
        'An AI-Based Application template designed to connect intelligent inference pipelines with a responsive web interface. Ideal for showcasing smart recommendation tools, automated text workflows, or interactive decision-support assistants.',
      image: 'assets/images/project-ai.jpg',
      stack: ['Artificial Intelligence', 'Deep Learning', 'Python', 'JavaScript'],
      repoUrl: 'https://github.com/'
    },
    data: {
      category: 'Data Analysis Projects',
      title: 'Exploratory Data & Visual Insights Engine',
      description:
        'A Data Analysis project template built for structured exploratory analysis using Pandas and NumPy. Focused on cleaning noisy datasets, computing summary statistics, identifying correlations, and presenting clear analytical findings.',
      image: 'assets/images/project-data.jpg',
      stack: ['Data Science', 'Pandas', 'NumPy', 'Python'],
      repoUrl: 'https://github.com/'
    },
    python: {
      category: 'Python Applications',
      title: 'Modular Automation & Utility Tooling',
      description:
        'A Python Application template emphasizing clean object-oriented structure, file/data automation, input validation, and reusable CLI or web-connected utilities managed with Git and GitHub.',
      image: 'assets/images/project-python.jpg',
      stack: ['Python', 'Git & GitHub', 'HTML / CSS', 'JavaScript'],
      repoUrl: 'https://github.com/'
    }
  };

  /* ------------------------------------------------------------------------
     2. DOM References
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const toastEl = document.getElementById('toast');
  const currentYearEl = document.getElementById('currentYear');

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     3. Toast Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     4. Header Scroll State & Progress Bar
     ------------------------------------------------------------------------ */
  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (header) {
      header.classList.toggle('scrolled', scrollTop > 24);
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     5. Mobile Hamburger Menu
     ------------------------------------------------------------------------ */
  function setMobileMenu(open) {
    if (!hamburgerBtn || !mobileMenu) return;
    hamburgerBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileMenu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     6. Active Navigation Highlighting on Scroll
     ------------------------------------------------------------------------ */
  if (sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
          document.querySelectorAll('.mobile-nav-link').forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-40% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('revealed'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     8. Category Filters (Skills & Projects)
     ------------------------------------------------------------------------ */
  function setupFilterGroup(buttonSelector, itemSelector, attrButton, attrItem) {
    const buttons = document.querySelectorAll(buttonSelector);
    const items = document.querySelectorAll(itemSelector);
    if (!buttons.length || !items.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute(attrButton);

        buttons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });

        items.forEach((item) => {
          const categories = (item.getAttribute(attrItem) || '').split(/\s+/);
          const match = filter === 'all' || categories.includes(filter);
          item.classList.toggle('is-hidden', !match);
          if (match) {
            item.classList.add('revealed');
          }
        });
      });
    });
  }

  setupFilterGroup('[data-skill-filter]', '.skill-card', 'data-skill-filter', 'data-skill-cat');
  setupFilterGroup('[data-project-filter]', '.project-card', 'data-project-filter', 'data-project-cat');

  /* ------------------------------------------------------------------------
     9. Project Details Modal
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalImg = document.getElementById('modalImg');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalStack = document.getElementById('modalStack');
  const modalRepoLink = document.getElementById('modalRepoLink');
  const modalDiscussBtn = document.getElementById('modalDiscussBtn');

  function openProjectModal(projectId) {
    const project = PROJECTS_DATA[projectId];
    if (!project || !projectModal) return;

    modalImg.src = project.image;
    modalImg.alt = `${project.title} preview`;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalRepoLink.href = project.repoUrl;

    modalStack.innerHTML = '';
    project.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('.project-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-project-id'));
    });
  });

  modalCloseBtn?.addEventListener('click', closeProjectModal);
  modalDiscussBtn?.addEventListener('click', closeProjectModal);

  projectModal?.addEventListener('click', (event) => {
    if (event.target === projectModal) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (projectModal?.classList.contains('open')) {
        closeProjectModal();
      }
      if (mobileMenu?.classList.contains('open')) {
        setMobileMenu(false);
      }
    }
  });

  /* ------------------------------------------------------------------------
     10. Copy to Clipboard Buttons
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy') || '';
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        const tempInput = document.createElement('input');
        tempInput.value = value;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showToast(`Copied: ${value}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     11. Contact Form Validation & Submission
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  function showFormFeedback(type, htmlContent) {
    if (!formFeedback) return;
    formFeedback.className = `form-feedback show ${type}`;
    formFeedback.innerHTML = htmlContent;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = (document.getElementById('contactName')?.value || '').trim();
      const email = (document.getElementById('contactEmail')?.value || '').trim();
      const message = (document.getElementById('contactMessage')?.value || '').trim();

      if (name.length < 2) {
        showFormFeedback('error', 'Please enter your name (at least 2 characters).');
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        showFormFeedback('error', 'Please enter a valid email address.');
        return;
      }

      if (message.length < 10) {
        showFormFeedback('error', 'Please write a brief message (at least 10 characters).');
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );
      const mailtoHref = `mailto:rehanblaouch00@gmail.com?subject=${subject}&body=${body}`;

      showFormFeedback(
        'success',
        `<strong>Thank you, ${escapeHtml(name)}!</strong> Your message is ready to send to <strong>rehanblaouch00@gmail.com</strong>.
        <div class="feedback-actions">
          <a href="${mailtoHref}" class="btn btn-primary btn-sm">Open Email App</a>
          <button type="button" class="btn btn-glass btn-sm" id="copyMsgBtn">Copy Message</button>
        </div>`
      );

      const copyMsgBtn = document.getElementById('copyMsgBtn');
      copyMsgBtn?.addEventListener('click', async () => {
        const plainText = `To: rehanblaouch00@gmail.com\nFrom: ${name} (${email})\n\n${message}`;
        try {
          await navigator.clipboard.writeText(plainText);
          showToast('Message copied to clipboard!');
        } catch {
          showToast('Use the Open Email App button to send.');
        }
      });

      showToast('Message prepared for Rehan Shabir');
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     12. Hero Neural Network Canvas Animation
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('neuralCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];
    let animationFrameId = null;

    function resizeCanvas() {
      const heroEl = canvas.parentElement;
      width = canvas.width = heroEl ? heroEl.clientWidth : window.innerWidth;
      height = canvas.height = heroEl ? heroEl.clientHeight : window.innerHeight;

      const count = Math.min(48, Math.max(20, Math.floor(width / 32)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.8 + 1.1,
        color: Math.random() > 0.5 ? 'rgba(59, 130, 246, 0.7)' : 'rgba(6, 182, 212, 0.7)'
      }));
    }

    function drawNetwork() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - dist / 145) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(drawNetwork);
    }

    resizeCanvas();
    drawNetwork();

    window.addEventListener('resize', resizeCanvas);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      } else if (!document.hidden && !animationFrameId) {
        drawNetwork();
      }
    });
  }
})();
