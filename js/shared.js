/* ==========================================================================
   SkillQuest Shared UI Behavior
   Reused across Homepage AND all future chapter pages:
   - Sticky header transition & scroll progress line
   - Active navigation link highlighting
   - Accessible mobile navigation drawer
   - Scroll reveal observer (respects prefers-reduced-motion)
   - "My Learning" interactive modal placeholder
   - Accessible toast notifications
   ========================================================================== */

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Sticky Header & Scroll Progress Bar
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = document.getElementById('site-header');
    const progressBar = document.getElementById('scroll-progress');
    if (!header) return;

    function updateHeader() {
      const scrollY = window.scrollY || window.pageYOffset;
      header.classList.toggle('is-scrolled', scrollY > 24);

      if (progressBar) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const pct = maxScroll > 0 ? Math.min(100, (scrollY / maxScroll) * 100) : 0;
        progressBar.style.width = `${pct}%`;
      }
    }

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    window.addEventListener('resize', updateHeader, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Active Section Highlighting in Nav
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    if (!navLinks.length) return;

    const sectionMap = navLinks
      .map((link) => {
        const target = document.querySelector(link.getAttribute('href'));
        return target ? { link, target } : null;
      })
      .filter(Boolean);

    if (!sectionMap.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove('is-active'));
            const match = sectionMap.find((s) => s.target === entry.target);
            if (match) match.link.classList.add('is-active');
          }
        });
      },
      { rootMargin: '-32% 0px -58% 0px', threshold: 0.01 }
    );

    sectionMap.forEach(({ target }) => observer.observe(target));
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const toggleBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-backdrop');
    const closeBtn = document.getElementById('drawer-close');
    if (!toggleBtn || !drawer || !backdrop) return;

    function setOpen(open) {
      toggleBtn.setAttribute('aria-expanded', String(open));
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && closeBtn) closeBtn.focus();
    }

    toggleBtn.addEventListener('click', () => {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!expanded);
    });

    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    backdrop.addEventListener('click', () => setOpen(false));

    drawer.querySelectorAll('a, button[data-close-drawer]').forEach((el) => {
      el.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Toast Notification Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById('sq-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'sq-toast';
      toast.className = 'sq-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span class="toast-text"></span>`;
      document.body.appendChild(toast);
    }

    toast.querySelector('.toast-text').textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     6. "My Learning" Placeholder Modal
     ------------------------------------------------------------------------ */
  function initMyLearningModal() {
    const overlay = document.getElementById('my-learning-modal');
    if (!overlay) return;

    const closeBtn = overlay.querySelector('.sq-modal-close');
    const triggers = document.querySelectorAll('[data-open-learning-modal]');
    const dismissBtns = overlay.querySelectorAll('[data-close-modal]');
    let lastFocused = null;

    // Populate live counts from modules-data.js
    const data = window.SKILLQUEST_DATA;
    if (data) {
      const liveChapters = data.modules.reduce((sum, m) => sum + (m.chapters?.length || 0), 0);
      const totalModulesEl = document.getElementById('modal-total-modules');
      const totalHoursEl = document.getElementById('modal-total-hours');
      const liveChaptersEl = document.getElementById('modal-live-chapters');
      if (totalModulesEl) totalModulesEl.textContent = data.book.totalModules;
      if (totalHoursEl) totalHoursEl.textContent = `${data.book.totalHours}h`;
      if (liveChaptersEl) liveChaptersEl.textContent = liveChapters;
    }

    function openModal() {
      lastFocused = document.activeElement;
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    triggers.forEach((btn) => btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    }));

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    dismissBtns.forEach((btn) => btn.addEventListener('click', closeModal));

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /* Export small helper API for home.js & future chapters */
  window.SkillQuestUI = {
    prefersReducedMotion,
    showToast,
    observeReveals: initScrollReveal
  };

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initActiveNav();
    initMobileDrawer();
    initScrollReveal();
    initMyLearningModal();
  });
})();
