/* ==========================================================================
   SkillQuest Grammar Academy — Progress & Local Storage Engine
   ========================================================================== */
(function () {
  const KEY = 'skillquest_grammar_academy_v1';
  const TOTAL_MODULES = 17;

  const DEFAULT_STATE = {
    completed: [],
    started: [],
    lastVisited: 1,
    practiceDone: 0,
    writingDrafts: {},
    speakingNotes: {}
  };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      const p = JSON.parse(raw);
      return {
        ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
        ...p,
        completed: Array.isArray(p.completed) ? p.completed : [],
        started: Array.isArray(p.started) ? p.started : []
      };
    } catch { return JSON.parse(JSON.stringify(DEFAULT_STATE)); }
  }

  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  }

  function markStarted(modNum) {
    const s = load();
    s.lastVisited = modNum;
    if (!s.started.includes(modNum)) s.started.push(modNum);
    save(s);
    return s;
  }

  function toggleComplete(modNum) {
    const s = load();
    const i = s.completed.indexOf(modNum);
    let nowDone = false;
    if (i === -1) { s.completed.push(modNum); nowDone = true; }
    else { s.completed.splice(i, 1); }
    save(s);
    return { state: s, nowDone };
  }

  function recordPractice() {
    const s = load();
    s.practiceDone = (s.practiceDone || 0) + 1;
    save(s);
    return s;
  }

  function saveNote(bucket, id, text) {
    const s = load();
    if (!s[bucket]) s[bucket] = {};
    s[bucket][id] = text;
    save(s);
  }

  function getPct(s) {
    return Math.round(((s.completed || []).length / TOTAL_MODULES) * 100);
  }

  function getModuleUrl(modNum) {
    if (modNum === 6) return 'tenses.html';
    if (modNum === 16) return 'speaking.html';
    if (modNum === 17) return 'writing.html';
    return `lesson.html?m=${modNum}`;
  }

  window.GrammarStore = {
    TOTAL_MODULES, load, save, markStarted, toggleComplete, recordPractice, saveNote, getPct, getModuleUrl
  };
})();
