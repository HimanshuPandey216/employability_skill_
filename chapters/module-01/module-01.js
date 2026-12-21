/* ==========================================================================
   SkillQuest — Module 01 Progress Store & Shared Interactive Utilities
   Stores learner takeaway checks & reflections safely in localStorage.
   NEVER stores passwords or sensitive credentials.
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'skillquest_mod01_progress_v1';

  const DEFAULT_STATE = {
    lesson1Takeaways: [],
    lesson2Takeaways: [],
    lesson1Completed: false,
    lesson2Completed: false,
    reflectionNotes: {
      topThree: '',
      dreamJob: '',
      skillsNeeded: '',
      thinkingOnline: ''
    }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        reflectionNotes: {
          ...DEFAULT_STATE.reflectionNotes,
          ...(parsed.reflectionNotes || {})
        }
      };
    } catch {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage unavailable (private mode); silently keep working in-memory
    }
  }

  function getLessonPct(state, lessonKey) {
    const arr = lessonKey === 'l1' ? state.lesson1Takeaways : state.lesson2Takeaways;
    return Math.round((Math.min(arr.length, 4) / 4) * 100);
  }

  function getModulePct(state) {
    const totalChecked = Math.min(state.lesson1Takeaways.length, 4) + Math.min(state.lesson2Takeaways.length, 4);
    return Math.round((totalChecked / 8) * 100);
  }

  function initSubnavSpy() {
    const pills = Array.from(document.querySelectorAll('.subnav-pill[href^="#"]'));
    if (!pills.length || !('IntersectionObserver' in window)) return;

    const map = pills
      .map((pill) => {
        const target = document.querySelector(pill.getAttribute('href'));
        return target ? { pill, target } : null;
      })
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            pills.forEach((p) => p.classList.remove('is-active'));
            const match = map.find((m) => m.target === entry.target);
            if (match) match.pill.classList.add('is-active');
          }
        });
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0.01 }
    );

    map.forEach(({ target }) => observer.observe(target));
  }

  window.Module1Store = {
    loadState,
    saveState,
    getLessonPct,
    getModulePct
  };

  document.addEventListener('DOMContentLoaded', initSubnavSpy);
})();
