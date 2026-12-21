/* ==========================================================================
   SkillQuest Homepage Interactive Logic
   - Renders the 8 Module Cards from modules-data.js (future-chapter ready!)
   - Renders the 6 Skill Highlight Cards
   - Powers the interactive 3D Digital Book hover tilt & glossy light sheen
   - Subtle scroll parallax on floating decorative elements
   - Smooth scroll for CTA buttons + accessible toast on disabled cards
   ========================================================================== */

(function () {
  const data = window.SKILLQUEST_DATA;
  const icons = window.SKILLQUEST_ICONS;
  const ui = window.SkillQuestUI;

  const CLOCK_ICON = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7v5l3 2"/>
    </svg>
  `;

  const LOCK_ICON = `
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2"/>
      <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
    </svg>
  `;

  const ARROW_ICON = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6"/>
    </svg>
  `;

  /* ------------------------------------------------------------------------
     1. Render the 8 Learning Module Cards
     ------------------------------------------------------------------------ */
  function renderModules() {
    const grid = document.getElementById('modules-grid');
    if (!grid || !data || !icons) return;

    const fragment = document.createDocumentFragment();

    data.modules.forEach((mod, index) => {
      const isAvailable = mod.status === 'available' && Boolean(mod.href);
      const delayMs = Math.min(index * 65, 420);

      const card = document.createElement('article');
      card.className = `module-card reveal${isAvailable ? ' is-unlocked' : ''}`;
      card.style.setProperty('--mod-accent', mod.accentColor);
      card.style.setProperty('--mod-soft', mod.softBg);
      card.style.transitionDelay = `${delayMs}ms`;
      card.setAttribute('data-module-id', mod.id);

      const statusLabel = isAvailable
        ? `${mod.chapters.length} ${mod.chapters.length === 1 ? 'Chapter' : 'Chapters'}`
        : 'Coming Soon';

      const actionMarkup = isAvailable
        ? `<a href="${mod.href}" class="module-explore-btn is-active">
             Explore Module ${ARROW_ICON}
           </a>`
        : `<button type="button" class="module-explore-btn" aria-disabled="true" data-coming-soon-title="Module ${mod.number}: ${mod.title}">
             ${LOCK_ICON} Explore Module
           </button>`;

      card.innerHTML = `
        <div class="module-card-top">
          <span class="module-num-badge">Module ${mod.number}</span>
          <span class="module-status-badge">${statusLabel}</span>
        </div>
        <div class="module-icon-wrap">
          ${icons[mod.iconKey] || ''}
        </div>
        <h3 class="module-title">${mod.title}</h3>
        <div class="module-meta">
          ${CLOCK_ICON}
          <span>Duration: ${mod.duration}</span>
        </div>
        <div class="module-card-footer">
          ${actionMarkup}
        </div>
      `;

      fragment.appendChild(card);
    });

    grid.appendChild(fragment);

    // Friendly feedback when clicking placeholder Coming Soon button
    grid.addEventListener('click', (e) => {
      const disabledBtn = e.target.closest('button[aria-disabled="true"]');
      if (!disabledBtn) return;
      const title = disabledBtn.getAttribute('data-coming-soon-title') || 'This module';
      if (ui && ui.showToast) {
        ui.showToast(`${title} is coming soon! Interactive chapters will unlock here shortly.`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Render the 6 "Why Learn These Skills?" Highlight Cards
     ------------------------------------------------------------------------ */
  function renderSkillHighlights() {
    const grid = document.getElementById('skills-highlight-grid');
    if (!grid || !data || !icons) return;

    const fragment = document.createDocumentFragment();

    data.skillHighlights.forEach((skill, index) => {
      const card = document.createElement('article');
      card.className = 'skill-card reveal';
      card.style.setProperty('--skill-color', skill.color);
      card.style.setProperty('--skill-soft', skill.softBg);
      card.style.transitionDelay = `${index * 70}ms`;

      card.innerHTML = `
        <div class="skill-icon-box">
          ${icons[skill.iconKey] || ''}
        </div>
        <h3>${skill.title}</h3>
        <p>${skill.description}</p>
        <div class="skill-card-accent" aria-hidden="true"></div>
      `;

      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     3. Interactive 3D Digital Book Tilt & Glare
     ------------------------------------------------------------------------ */
  function initBook3D() {
    const stage = document.getElementById('book-stage');
    const book = document.getElementById('book-3d');
    const glare = document.getElementById('book-cover-glare');
    if (!stage || !book) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const restingTransform = 'rotateY(-18deg) rotateX(5deg)';
    let rafId = null;

    function handleMove(e) {
      const rect = stage.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width; // 0..1
      const relY = (e.clientY - rect.top) / rect.height; // 0..1

      const rotY = -20 + (relX - 0.5) * 32; // subtle, natural tilt
      const rotX = 6 - (relY - 0.5) * 20;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        book.style.transform = `translateY(-8px) scale(1.03) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
        if (glare) {
          glare.style.setProperty('--glare-x', `${(relX * 100).toFixed(1)}%`);
          glare.style.setProperty('--glare-y', `${(relY * 100).toFixed(1)}%`);
        }
      });
    }

    function handleLeave() {
      if (rafId) cancelAnimationFrame(rafId);
      book.style.transform = restingTransform;
      if (glare) {
        glare.style.setProperty('--glare-x', '30%');
        glare.style.setProperty('--glare-y', '20%');
      }
    }

    stage.addEventListener('pointermove', handleMove);
    stage.addEventListener('pointerleave', handleLeave);

    // Clicking the 3D book also smoothly scrolls to the modules section
    const wrapper = document.getElementById('book-3d-wrapper');
    if (wrapper) {
      wrapper.addEventListener('click', () => {
        const modulesSection = document.getElementById('modules');
        if (modulesSection) modulesSection.scrollIntoView({ behavior: 'smooth' });
      });
      wrapper.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const modulesSection = document.getElementById('modules');
          if (modulesSection) modulesSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Subtle Scroll Parallax for Decorative Shapes & Chips
     ------------------------------------------------------------------------ */
  function initParallax() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
    if (!parallaxEls.length) return;

    let ticking = false;

    function update() {
      const scrollY = window.scrollY || window.pageYOffset;
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0;
        const offset = Math.max(-45, Math.min(45, scrollY * speed));
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     5. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  function setCurrentYear() {
    const el = document.getElementById('current-year');
    if (el) el.textContent = new Date().getFullYear();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderModules();
    renderSkillHighlights();
    initBook3D();
    initParallax();
    setCurrentYear();
    // Re-run reveal observer now that dynamic module & skill cards are in the DOM
    if (window.SkillQuestUI && typeof window.SkillQuestUI.observeReveals === 'function') {
      window.SkillQuestUI.observeReveals();
    }
  });
})();
