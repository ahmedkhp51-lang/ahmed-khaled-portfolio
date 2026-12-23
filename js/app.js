/**
 * ============================================================================
 * APPLICATION LOGIC — Ahmed Khaled Portfolio
 * ============================================================================
 * Dynamically renders editable skills, projects, and timeline from js/data.js,
 * wires accessible navigation, filters, case-study modal, and contact form.
 */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const ICONS = {
    table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    chartBar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>',
    trendingUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
  };

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  /* Bind editable profile links */
  function hydrateProfileLinks() {
    const p = DATA.profile;
    document.querySelectorAll('[data-profile-email]').forEach((el) => {
      el.textContent = p.email;
    });
    document.querySelectorAll('[data-profile-email-href]').forEach((el) => {
      el.setAttribute('href', p.emailHref);
    });
    document.querySelectorAll('[data-profile-linkedin]').forEach((el) => {
      el.textContent = p.linkedin;
    });
    document.querySelectorAll('[data-profile-linkedin-href]').forEach((el) => {
      el.setAttribute('href', p.linkedinHref);
      if (p.linkedinHref === '#') {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          showToast('Replace your LinkedIn URL in js/data.js before publishing.');
        });
      }
    });
    document.querySelectorAll('[data-profile-github]').forEach((el) => {
      el.textContent = p.github;
    });
    document.querySelectorAll('[data-profile-github-href]').forEach((el) => {
      el.setAttribute('href', p.githubHref);
      if (p.githubHref === '#') {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          showToast('Replace your GitHub URL in js/data.js before publishing.');
        });
      }
    });
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* Render Interactive Skills Grid */
  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    grid.innerHTML = DATA.skills.map((skill) => {
      const segs = [1, 2, 3, 4].map((n) =>
        `<span class="skill-seg ${n <= skill.levelScore ? 'is-filled' : ''}" aria-hidden="true"></span>`
      ).join('');

      const chips = skill.topics.map((t) => `<span class="skill-chip">${t}</span>`).join('');

      return `
        <button type="button" class="skill-card reveal" data-category="${skill.category}" aria-expanded="false" id="skill-${skill.id}">
          <div class="skill-top">
            <div class="skill-icon" aria-hidden="true">${ICONS[skill.icon] || ICONS.code}</div>
            <span class="skill-category-tag">${skill.categoryLabel}</span>
          </div>
          <div>
            <h3 class="skill-name">${skill.name}</h3>
            <p class="skill-desc">${skill.description}</p>
          </div>
          <div class="skill-meter">
            <div class="skill-meter-row">
              <span class="skill-level-label">${skill.levelLabel}</span>
              <span class="skill-expand-hint">Details +</span>
            </div>
            <div class="skill-segments" aria-label="Editable level ${skill.levelScore} out of 4">${segs}</div>
          </div>
          <div class="skill-details">${chips}</div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.skill-card').forEach((card) => {
      card.addEventListener('click', () => {
        const expanded = card.getAttribute('aria-expanded') === 'true';
        card.setAttribute('aria-expanded', String(!expanded));
        card.classList.toggle('is-expanded', !expanded);
        const hint = card.querySelector('.skill-expand-hint');
        if (hint) hint.textContent = !expanded ? 'Details −' : 'Details +';
      });
    });

    // Category filter buttons
    const filterButtons = document.querySelectorAll('[data-skill-filter]');
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-skill-filter');
        filterButtons.forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        grid.querySelectorAll('.skill-card').forEach((card) => {
          const match = filter === 'all' || card.getAttribute('data-category') === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* Render Featured Projects Grid */
  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.innerHTML = DATA.projects.map((proj) => {
      const badgeClass = `status-badge--${proj.status}`;
      const toolsHtml = proj.tools.map((tool) => `<span class="tool-tag">${tool}</span>`).join('');
      const previewSvg = window.PortfolioCharts
        ? window.PortfolioCharts.renderProjectPreview(proj.previewType)
        : '';

      return `
        <article class="project-card reveal" data-status="${proj.status}" id="project-${proj.id}">
          <div class="project-preview">
            <div class="preview-header">
              <span class="status-badge ${badgeClass}">
                <span class="s-dot" aria-hidden="true"></span>
                ${proj.statusLabel}
              </span>
              <span class="preview-mockup-label">Dashboard Preview</span>
            </div>
            <div class="preview-graphic">${previewSvg}</div>
          </div>
          <div class="project-body">
            <div>
              <h3 class="project-title">${proj.title}</h3>
              <p class="project-desc">${proj.description}</p>
            </div>
            <dl class="project-meta-block">
              <div class="project-meta-item">
                <dt>Business Problem</dt>
                <dd>${proj.businessProblem}</dd>
              </div>
              <div class="project-meta-item">
                <dt>Key Insights</dt>
                <dd>${proj.keyInsights}</dd>
              </div>
            </dl>
            <div class="project-tools">${toolsHtml}</div>
            <div class="project-actions">
              <button type="button" class="btn btn--secondary btn--sm" data-open-project="${proj.id}">
                View Structure ${ICONS.arrowRight}
              </button>
              <a href="${proj.githubUrl}" class="btn btn--ghost" data-project-repo="${proj.id}">
                ${ICONS.github}
                <span>${proj.githubLabel}</span>
              </a>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-open-project')));
    });

    grid.querySelectorAll('[data-project-repo]').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (link.getAttribute('href') === '#') {
          e.preventDefault();
          showToast('Add your real GitHub repository URL for this project in js/data.js.');
        }
      });
    });

    const filterBtns = document.querySelectorAll('[data-project-filter]');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-project-filter');
        filterBtns.forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        const cards = grid.querySelectorAll('.project-card');
        let visibleCount = 0;
        cards.forEach((card) => {
          const match = filter === 'all' || card.getAttribute('data-status') === filter;
          card.classList.toggle('is-hidden', !match);
          if (match) visibleCount += 1;
        });
        const emptyEl = document.getElementById('projects-empty');
        const emptyStatusEl = document.getElementById('projects-empty-status');
        if (emptyEl && emptyStatusEl) {
          emptyStatusEl.textContent = filter.replace('-', ' ');
          emptyEl.classList.toggle('is-visible', visibleCount === 0);
        }
      });
    });
  }

  /* Accessible Case Study Modal */
  function openProjectModal(projectId) {
    const proj = DATA.projects.find((p) => p.id === projectId);
    const backdrop = document.getElementById('project-modal');
    if (!proj || !backdrop) return;

    const badge = document.getElementById('modal-status');
    badge.className = `status-badge status-badge--${proj.status}`;
    badge.innerHTML = `<span class="s-dot" aria-hidden="true"></span>${proj.statusLabel}`;

    document.getElementById('modal-title').textContent = proj.title;
    document.getElementById('modal-preview').innerHTML = window.PortfolioCharts
      ? window.PortfolioCharts.renderProjectPreview(proj.previewType)
      : '';
    document.getElementById('modal-problem').textContent = proj.businessProblem;
    document.getElementById('modal-insights').textContent = proj.keyInsights;
    document.getElementById('modal-tools').innerHTML = proj.tools
      .map((t) => `<span class="tool-tag">${t}</span>`).join('');
    document.getElementById('modal-steps').innerHTML = proj.methodology
      .map((s) => `<li>${s}</li>`).join('');

    const repoLink = document.getElementById('modal-repo-link');
    repoLink.setAttribute('href', proj.githubUrl);
    repoLink.onclick = (e) => {
      if (proj.githubUrl === '#') {
        e.preventDefault();
        showToast('Replace the GitHub URL in js/data.js once the repository is published.');
      }
    };

    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    document.getElementById('modal-close-btn').focus();
  }

  function closeProjectModal() {
    const backdrop = document.getElementById('project-modal');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function initModal() {
    const backdrop = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    if (!backdrop || !closeBtn) return;

    closeBtn.addEventListener('click', closeProjectModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeProjectModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
        closeProjectModal();
      }
    });
  }

  /* Render Learning Journey Timeline */
  function renderJourney() {
    const container = document.getElementById('journey-timeline');
    if (!container) return;

    container.innerHTML = DATA.journey.map((item) => {
      const topics = item.topics.map((t) => `<span class="skill-chip">${t}</span>`).join('');
      return `
        <article class="timeline-item ${item.isCurrent ? 'is-current' : ''} reveal">
          <div class="timeline-node" aria-hidden="true"></div>
          <div class="timeline-card">
            <div class="timeline-meta">
              <span class="timeline-phase">${item.phase}</span>
              <span class="timeline-date">${item.dateLabel}</span>
            </div>
            <h3 class="timeline-title">${item.title}</h3>
            <p class="timeline-desc">${item.description}</p>
            <div class="timeline-topics">${topics}</div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* Navigation, Scroll-Spy & Mobile Drawer */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-drawer a');
    const sections = document.querySelectorAll('main section[id]');

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 24);

      let currentId = '';
      const scrollPos = window.scrollY + 140;
      sections.forEach((sec) => {
        if (scrollPos >= sec.offsetTop) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('is-active', href === `#${currentId}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (mobileToggle && drawer) {
      mobileToggle.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('is-open');
        mobileToggle.setAttribute('aria-expanded', String(isOpen));
      });
      drawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          drawer.classList.remove('is-open');
          mobileToggle.setAttribute('aria-expanded', 'false');
        });
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          drawer.classList.remove('is-open');
          mobileToggle.setAttribute('aria-expanded', 'false');
          mobileToggle.focus();
        }
      });
    }
  }

  /* Scroll Reveal Observer */
  function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    targets.forEach((el) => observer.observe(el));
  }

  /* Copy Email Micro-Interaction */
  function initCopyButtons() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const email = DATA.profile.email;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email)
          .then(() => {
            copyBtn.textContent = 'Copied';
            showToast('Copied email text to clipboard.');
            setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
          })
          .catch(() => showToast('Update your email inside js/data.js to enable copying.'));
      } else {
        showToast('Clipboard unavailable — update your email inside js/data.js.');
      }
    });
  }

  /* Accessible Contact Form Validation & Honest Submission */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const feedback = document.getElementById('form-feedback');

    function setError(id, msg) {
      const el = document.getElementById(`err-${id}`);
      if (el) el.textContent = msg;
    }

    ['name', 'email', 'message'].forEach((field) => {
      const input = document.getElementById(`contact-${field}`);
      if (input) {
        input.addEventListener('input', () => setError(field, ''));
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      feedback.className = 'form-feedback';
      feedback.textContent = '';

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const topic = document.getElementById('contact-topic').value;
      const message = document.getElementById('contact-message').value.trim();

      let valid = true;
      setError('name', '');
      setError('email', '');
      setError('message', '');

      if (name.length < 2) {
        setError('name', 'Please enter your name.');
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('email', 'Please enter a valid email address.');
        valid = false;
      }
      if (message.length < 12) {
        setError('message', 'Please share a brief message (at least 12 characters).');
        valid = false;
      }
      if (!valid) return;

      // Optional live endpoint support if configured in js/data.js
      if (DATA.profile.formEndpoint) {
        try {
          const res = await fetch(DATA.profile.formEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, topic, message })
          });
          if (!res.ok) throw new Error('Submission error');
          feedback.className = 'form-feedback is-success';
          feedback.textContent = 'Thank you! Your message was sent successfully.';
          form.reset();
        } catch {
          feedback.className = 'form-feedback is-error';
          feedback.textContent = 'Could not send via the configured endpoint. Please use the email link on the left.';
        }
        return;
      }

      // Honest static fallback: no fake "server sent" claim
      feedback.className = 'form-feedback is-success';
      feedback.textContent = `Message draft validated for "${topic}". Connect a Formspree/Web3Forms endpoint or replace emailHref in js/data.js to receive live submissions directly.`;
      showToast('Draft validated — connect your email endpoint in js/data.js.');
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    hydrateProfileLinks();
    renderSkills();
    renderProjects();
    renderJourney();
    initModal();
    initNavigation();
    initCopyButtons();
    initContactForm();
    initScrollReveal();
    if (window.PortfolioCharts) {
      window.PortfolioCharts.initHeroChart();
    }
  });
})();
