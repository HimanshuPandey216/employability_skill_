/* ==========================================================================
   SkillQuest — Lesson 1.1 Interactive Behavior
   Covers Warm-up Thinking Box, Formula Explorer, Person A/B Spotlight,
   11 Benefit Cards, Car Repair Scenario, Mindset Reflection & Takeaways.
   ========================================================================== */

(function () {
  const CHECK_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>`;

  /* ------------------------------------------------------------------------
     1. Warm-Up Thinking Box (Workbook p. 12)
     ------------------------------------------------------------------------ */
  const WARMUP_ITEMS = [
    'Good communication skills',
    'Good typing skills',
    'Good cooking skills',
    'Good English writing skills',
    'Problem-solving skills',
    'Quick-learner',
    'Fighting skills',
    'Teamwork'
  ];

  function initWarmup() {
    const container = document.getElementById('warmup-pills');
    const feedback = document.getElementById('warmup-feedback');
    if (!container) return;

    WARMUP_ITEMS.forEach((label) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'check-pill-btn';
      btn.innerHTML = `<span class="tick-box">${CHECK_SVG}</span><span>${label}</span>`;
      btn.addEventListener('click', () => {
        btn.classList.toggle('is-selected');
        const selected = Array.from(container.querySelectorAll('.is-selected')).map((b) => b.textContent.trim());
        if (selected.length > 0) {
          feedback.classList.add('is-visible');
          feedback.innerHTML =
            selected.includes('Fighting skills')
              ? 'Great observation! Notice how qualities like <strong>communication, problem-solving, teamwork, and being a quick learner</strong> help in almost every workplace — while <em>fighting skills</em> are never helpful at work, and cooking helps mainly in food-related jobs!'
              : 'Spot on! Qualities like <strong>communication, problem-solving, teamwork, quick learning, and writing/typing</strong> help people perform better and grow in almost any job or business.';
        } else {
          feedback.classList.remove('is-visible');
        }
      });
      container.appendChild(btn);
    });
  }

  /* ------------------------------------------------------------------------
     2. Interactive Formula: EMPLOY + ABILITY + SKILL = EMPLOYABILITY SKILLS
     ------------------------------------------------------------------------ */
  const FORMULA_INFO = {
    employ: {
      title: 'EMPLOY',
      body: 'To be given a job by an employer or to have your own business. A person is said to be employed when they regularly receive payment for their work.'
    },
    ability: {
      title: 'ABILITY',
      body: 'Having the skills and knowledge needed to perform a task well.'
    },
    skill: {
      title: 'SKILL',
      body: 'The ability to do something well and put knowledge into action — not just knowing it in theory, but actually doing it!'
    },
    employability: {
      title: 'EMPLOYABILITY SKILLS',
      body: 'A collection of skills that help a person get employed, perform well at work and grow in their career — while also helping in everyday personal life!'
    }
  };

  function initFormula() {
    const cards = Array.from(document.querySelectorAll('[data-formula]'));
    const titleEl = document.getElementById('formula-detail-title');
    const bodyEl = document.getElementById('formula-detail-body');
    if (!cards.length || !titleEl || !bodyEl) return;

    function activate(key) {
      const info = FORMULA_INFO[key];
      if (!info) return;
      cards.forEach((c) => c.classList.toggle('is-active', c.dataset.formula === key));
      titleEl.textContent = info.title;
      bodyEl.textContent = info.body;
    }

    cards.forEach((card) => {
      card.addEventListener('click', () => activate(card.dataset.formula));
      card.addEventListener('mouseenter', () => activate(card.dataset.formula));
    });
  }

  /* ------------------------------------------------------------------------
     3. Person A vs Person B Spotlight Toggle
     ------------------------------------------------------------------------ */
  function initPersonToggle() {
    const tabs = Array.from(document.querySelectorAll('[data-person]'));
    const cardA = document.getElementById('person-a-card');
    const cardB = document.getElementById('person-b-card');
    if (!tabs.length || !cardA || !cardB) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const mode = tab.dataset.person;
        tabs.forEach((t) => t.classList.toggle('is-active', t === tab));

        if (mode === 'both') {
          cardA.classList.remove('is-spotlight', 'is-dimmed');
          cardB.classList.add('is-spotlight');
          cardB.classList.remove('is-dimmed');
        } else if (mode === 'a') {
          cardA.classList.add('is-spotlight');
          cardA.classList.remove('is-dimmed');
          cardB.classList.remove('is-spotlight');
          cardB.classList.add('is-dimmed');
        } else {
          cardB.classList.add('is-spotlight');
          cardB.classList.remove('is-dimmed');
          cardA.classList.remove('is-spotlight');
          cardA.classList.add('is-dimmed');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. All 11 Benefits of Employability Skills (Workbook p. 13)
     ------------------------------------------------------------------------ */
  const BENEFITS = [
    { title: 'Behave professionally in the workplace', desc: 'Show respect, punctuality, and a positive attitude every day.', color: '#315DA8', soft: '#EAF3FF' },
    { title: 'Work effectively with a team', desc: 'Share tasks fairly, listen to peers, and hit goals together.', color: '#1FA8A0', soft: '#E0F7F5' },
    { title: 'Identify and solve problems', desc: 'Spot issues early and think calmly about practical solutions.', color: '#D98F00', soft: '#FFF1CC' },
    { title: 'Communicate well', desc: 'Express ideas clearly and listen carefully to customers and teammates.', color: '#E65D41', soft: '#FFE6E0' },
    { title: 'Gain digital literacy', desc: 'Understand basic devices, files, and online tools for modern jobs.', color: '#5A54D1', soft: '#EBEAFE' },
    { title: 'Discover a meaningful career path', desc: 'Connect your strengths and interests with real opportunities.', color: '#B84C8F', soft: '#F9E6F2' },
    { title: 'Improve chances of getting hired', desc: 'Stand out in interviews by showing both trade and soft skills.', color: '#22A06B', soft: '#E3F7EE' },
    { title: 'Use digital technology confidently', desc: 'Prepare bills, emails, and reports comfortably without hesitation.', color: '#2589D8', soft: '#E4F2FC' },
    { title: 'Speak English confidently', desc: 'Read instructions and greet people clearly in workplace English.', color: '#315DA8', soft: '#EAF3FF' },
    { title: 'Build personal confidence', desc: 'Trust your ability to learn new tasks and handle fresh challenges.', color: '#D98F00', soft: '#FFF1CC' },
    { title: 'Present yourself well at work', desc: 'Carry yourself neatly, politely, and professionally in any setting.', color: '#E65D41', soft: '#FFE6E0' }
  ];

  function renderBenefits() {
    const grid = document.getElementById('benefits-grid');
    if (!grid) return;

    BENEFITS.forEach((b, idx) => {
      const card = document.createElement('article');
      card.className = 'benefit-card reveal';
      card.style.setProperty('--b-color', b.color);
      card.style.setProperty('--b-soft', b.soft);
      card.style.transitionDelay = `${Math.min(idx * 40, 320)}ms`;
      card.innerHTML = `
        <div class="benefit-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/>
          </svg>
        </div>
        <h3>${b.title}</h3>
        <p>${b.desc}</p>
      `;
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     5. Scenario 1: Car Repair Business Interactive Explorer
     ------------------------------------------------------------------------ */
  const CAR_TRAITS = [
    { label: 'Identifying problems in cars', key: true },
    { label: 'Manages their house well', key: false },
    { label: 'Using computers to prepare bills', key: true },
    { label: 'Repairing and replacing defective parts', key: true },
    { label: 'Communicating with customers', key: true },
    { label: 'Being honest and dedicated', key: true }
  ];

  function initCarScenario() {
    const grid = document.getElementById('car-scenario-grid');
    const feedback = document.getElementById('car-scenario-feedback');
    if (!grid || !feedback) return;

    CAR_TRAITS.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'check-pill-btn';
      btn.innerHTML = `<span class="tick-box">${CHECK_SVG}</span><span>${item.label}</span>`;
      btn.addEventListener('click', () => {
        btn.classList.toggle('is-selected');
        const anySelected = grid.querySelectorAll('.is-selected').length > 0;
        if (!anySelected) {
          feedback.classList.remove('is-visible');
          return;
        }
        feedback.classList.add('is-visible');
        feedback.innerHTML =
          'A great hire brings a <strong>mix of technical &amp; employability skills</strong>: diagnosing &amp; repairing cars (<em>technical</em>), using computers to bill customers (<em>digital</em>), communicating clearly, and showing honesty &amp; dedication (<em>employability</em>)! Managing a house well is a nice personal habit, though it isn’t the core requirement for hiring a car mechanic.';
      });
      grid.appendChild(btn);
    });
  }

  /* ------------------------------------------------------------------------
     6. Growth Mindset Reflection Activity (Workbook p. 15)
     ------------------------------------------------------------------------ */
  const GROWTH_INDICATORS = [
    'I am curious and explore things I want to know.',
    'I believe practice helps me improve.',
    'I believe failures are learning opportunities.',
    'I accept challenges.',
    'Other people’s success inspires me.',
    'I see feedback as an opportunity to learn.'
  ];

  const FIXED_INDICATORS = [
    'I should not waste effort learning new things.',
    'Skills are naturally gifted and cannot improve.',
    'I should avoid trying anything new because I might fail.',
    'Other people’s success makes me feel threatened.',
    'I should not take feedback from anyone.'
  ];

  function initMindsetReflection() {
    const gList = document.getElementById('reflect-growth-list');
    const fList = document.getElementById('reflect-fixed-list');
    const gCount = document.getElementById('count-growth');
    const fCount = document.getElementById('count-fixed');
    const msg = document.getElementById('reflection-message');
    if (!gList || !fList) return;

    function updateSummary() {
      const g = gList.querySelectorAll('.is-selected').length;
      const f = fList.querySelectorAll('.is-selected').length;
      gCount.textContent = g;
      fCount.textContent = f;
      msg.textContent =
        'Your mindset is not permanent. You can develop a growth mindset by practising, learning from mistakes and staying curious.';
    }

    function build(list, items, type) {
      items.forEach((text) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `reflection-option reflection-option--${type}`;
        btn.innerHTML = `<span class="opt-box">${CHECK_SVG}</span><span>${text}</span>`;
        btn.addEventListener('click', () => {
          btn.classList.toggle('is-selected');
          updateSummary();
        });
        list.appendChild(btn);
      });
    }

    build(gList, GROWTH_INDICATORS, 'growth');
    build(fList, FIXED_INDICATORS, 'fixed');
  }

  /* ------------------------------------------------------------------------
     7. Lesson 1.1 Key Takeaways (Persisted via Module1Store)
     ------------------------------------------------------------------------ */
  const TAKEAWAYS = [
    { id: 'l1-t1', label: 'Takeaway 01', text: 'Employability skills help people get employed and succeed at work.' },
    { id: 'l1-t2', label: 'Takeaway 02', text: 'Employers value both technical and employability skills.' },
    { id: 'l1-t3', label: 'Takeaway 03', text: 'Self-learning supports lifelong learning.' },
    { id: 'l1-t4', label: 'Takeaway 04', text: 'A growth mindset helps us learn from mistakes and improve.' }
  ];

  function initTakeaways() {
    const grid = document.getElementById('l1-takeaways');
    const miniFill = document.getElementById('l1-mini-fill');
    const miniPct = document.getElementById('l1-mini-pct');
    const store = window.Module1Store;
    if (!grid || !store) return;

    const state = store.loadState();

    function syncProgress() {
      const pct = store.getLessonPct(state, 'l1');
      if (miniFill) miniFill.style.width = `${pct}%`;
      if (miniPct) miniPct.textContent = `${pct}%`;
    }

    TAKEAWAYS.forEach((t) => {
      const checked = state.lesson1Takeaways.includes(t.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `takeaway-card${checked ? ' is-checked' : ''}`;
      btn.innerHTML = `
        <span class="takeaway-check">${CHECK_SVG}</span>
        <div>
          <strong>${t.label}</strong>
          <span>${t.text}</span>
        </div>
      `;
      btn.addEventListener('click', () => {
        btn.classList.toggle('is-checked');
        const idx = state.lesson1Takeaways.indexOf(t.id);
        if (idx === -1) state.lesson1Takeaways.push(t.id);
        else state.lesson1Takeaways.splice(idx, 1);
        state.lesson1Completed = state.lesson1Takeaways.length === TAKEAWAYS.length;
        store.saveState(state);
        syncProgress();
      });
      grid.appendChild(btn);
    });

    syncProgress();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const y = document.getElementById('l1-year');
    if (y) y.textContent = new Date().getFullYear();

    initWarmup();
    initFormula();
    initPersonToggle();
    renderBenefits();
    initCarScenario();
    initMindsetReflection();
    initTakeaways();

    if (window.SkillQuestUI && typeof window.SkillQuestUI.observeReveals === 'function') {
      window.SkillQuestUI.observeReveals();
    }
  });
})();
