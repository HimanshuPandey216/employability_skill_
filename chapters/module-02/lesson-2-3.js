/* ==========================================================================
   SkillQuest — Lesson 2.3 Interactive Logic
   Warm-up Yes/No, Mechanic Tool Challenge, 5-Step Decision Flowchart,
   5-Step Worksheet, 3 Practice Scenarios & Key Takeaways.
   ========================================================================== */

(function () {
  const CHECK_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>`;

  /* ---------------- 1. Warm-Up Yes/No ---------------- */
  function initWarmup() {
    const wrap = document.getElementById('l23-warmup');
    if (!wrap) return;
    const rows = [
      'I can solve all problems in my life easily',
      'I need the support of my family/friends to make decisions',
      'I can take decisions on my own'
    ];
    rows.forEach((text) => {
      const div = document.createElement('div');
      div.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;background:#fff;padding:0.85rem 1.05rem;border-radius:14px;border:1.5px solid rgba(20,45,82,0.1);';
      div.innerHTML = `<span style="font-weight:600;color:#142D52;font-size:0.94rem;">${text}</span>
        <div style="display:flex;gap:0.45rem;">
          <button type="button" class="sd-chip">Yes</button>
          <button type="button" class="sd-chip">No</button>
        </div>`;
      const btns = div.querySelectorAll('button');
      btns.forEach((b) => b.addEventListener('click', () => {
        btns.forEach((x) => { x.classList.remove('is-selected'); x.style.background = ''; x.style.color = ''; });
        b.classList.add('is-selected');
        b.style.background = '#315DA8';
        b.style.color = '#fff';
      }));
      wrap.appendChild(div);
    });
  }

  /* ---------------- 2. Mechanic's Tool Challenge ---------------- */
  function initMechanic() {
    const wrap = document.getElementById('mechanic-tools');
    const fb = document.getElementById('mechanic-feedback');
    if (!wrap || !fb) return;

    const tools = [
      { emoji: '🔧', name: 'Wrench / Spanner', relevant: true },
      { emoji: '⚙️', name: 'Spare Gear / Nut', relevant: true },
      { emoji: '🛢️', name: 'Oil Can / Lubricant', relevant: true },
      { emoji: '🧽', name: 'Cleaning Cloth', relevant: true },
      { emoji: '💇', name: 'Hair Dryer', relevant: false },
      { emoji: '🖌️', name: 'Paint Brush', relevant: false }
    ];

    tools.forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tool-btn';
      btn.innerHTML = `<span class="t-emoji" aria-hidden="true">${t.emoji}</span><strong>${t.name}</strong>`;
      btn.addEventListener('click', () => {
        btn.classList.toggle(t.relevant ? 'is-picked' : 'is-unneeded');
        fb.style.display = 'block';
        fb.innerHTML =
          '<strong>Smart thinking!</strong> By asking questions first (“What happened to the car? Where is it stopped?”), a mechanic picks practical essentials like a <strong>wrench, spare parts, oil can, and cleaning cloth</strong> — instead of packing unneeded items like a hair dryer or paint brush!';
      });
      wrap.appendChild(btn);
    });
  }

  /* ---------------- 3. Five Steps of Decision Making ---------------- */
  const DM_STEPS = [
    { num: '1', title: 'Identify the Problem', desc: 'Get very clear about what needs to be solved or decided.', ex: 'Example: “I am unsure which course matches my interests and career goals.”' },
    { num: '2', title: 'Generate Options', desc: 'Think creatively and list two or more possible choices.', ex: 'Example: Data entry, programming, office assistant work, or Desktop Publishing.' },
    { num: '3', title: 'Select the Best Option', desc: 'Compare pros and cons carefully using facts and critical thinking.', ex: 'Example: Choosing Desktop Publishing because it blends computers with drawing.' },
    { num: '4', title: 'Implement the Decision', desc: 'Put your chosen option into action with small practical steps.', ex: 'Example: Enrolling in the course, attending regularly, and practising digital art.' },
    { num: '5', title: 'Evaluate and Learn', desc: 'Notice what happened afterwards and remember what you learned for next time.', ex: 'Example: Reflecting on whether you enjoy the course and what to improve next.' }
  ];

  function initDecisionSteps() {
    const row = document.getElementById('dm-steps-row');
    const box = document.getElementById('dm-detail-box');
    if (!row || !box) return;

    function show(idx) {
      const s = DM_STEPS[idx];
      row.querySelectorAll('.dm-step-btn').forEach((b, i) => b.classList.toggle('is-active', i === idx));
      box.innerHTML = `
        <h3>Step ${s.num}: ${s.title}</h3>
        <p>${s.desc}</p>
        <p style="margin-top:0.65rem;font-weight:600;color:#142D52;">${s.ex}</p>
      `;
    }

    DM_STEPS.forEach((s, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dm-step-btn${idx === 0 ? ' is-active' : ''}`;
      btn.innerHTML = `<div class="dm-num">${s.num}</div><h4>${s.title}</h4>`;
      btn.addEventListener('click', () => show(idx));
      row.appendChild(btn);
    });
    show(0);
  }

  /* ---------------- 4. 5-Step Worksheet (Relocation Scenario) ---------------- */
  function initWorksheet() {
    const wrap = document.getElementById('dm-worksheet');
    const saveBtn = document.getElementById('save-dm-btn');
    const saved = document.getElementById('dm-saved');
    const store = window.Module2Store;
    if (!wrap || !store) return;

    const state = store.loadState();
    const prompts = [
      '1. What is the problem?',
      '2. What are your options?',
      '3. What is the best option for you?',
      '4. How will you implement this option?',
      '5. What did you learn from this decision?'
    ];

    const inputs = prompts.map((label, idx) => {
      const div = document.createElement('div');
      div.className = 'm2-field';
      const id = `dm-ws-${idx}`;
      div.innerHTML = `<label for="${id}">${label}</label><textarea id="${id}" placeholder="Write your thoughtful answer..."></textarea>`;
      const ta = div.querySelector('textarea');
      ta.value = (state.notes.dmState && state.notes.dmState[idx]) || '';
      wrap.appendChild(div);
      return ta;
    });

    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        state.notes.dmState = inputs.map((t) => t.value);
        store.saveState(state);
        if (saved) saved.style.display = 'inline-block';
        if (window.SkillQuestUI && window.SkillQuestUI.showToast) window.SkillQuestUI.showToast('5-step decision plan saved!');
      });
    }
  }

  /* ---------------- 5. Practice Decision Making (3 Scenarios) ---------------- */
  const SCENARIOS = [
    {
      label: 'Scenario 1: Job vs Study',
      situation: 'Should you take a job or continue studying after completing your ITI course?',
      options: [
        { title: 'Start Working Now', outcome: 'Earn income, gain hands-on workplace experience, and learn skills directly on the job.' },
        { title: 'Continue Studying', outcome: 'Build deeper qualifications (like a diploma or advanced course) for specialised roles later.' },
        { title: 'Work + Part-Time Learning', outcome: 'Earn while taking online or evening courses to keep growing your skills steadily.' }
      ]
    },
    {
      label: 'Scenario 2: Career Pathway',
      situation: 'Which career pathway is best for you?',
      options: [
        { title: 'Follow Your Interest & Strengths', outcome: 'Match roles with your smart areas (from Lesson 2.1) and abilities (from Lesson 2.2).' },
        { title: 'Explore Apprenticeships', outcome: 'Use portals like NAPS to learn a trade practically while earning a stipend.' },
        { title: 'Talk to Mentors & Research', outcome: 'Ask experienced workers and search online for growing skills in your chosen field.' }
      ]
    },
    {
      label: 'Scenario 3: First Week Jitters',
      situation: 'You have joined a new job, but during the first week you feel that you do not enjoy the work. What will you do?',
      options: [
        { title: 'Give It a Fair Try', outcome: 'New jobs often feel unfamiliar in week one — ask questions and learn the routine first.' },
        { title: 'Speak With Your Supervisor', outcome: 'Share what feels challenging and ask for guidance, training, or clearer expectations.' },
        { title: 'Reflect & Plan Next Steps', outcome: 'Notice which tasks you like vs dislike so any future move is thoughtful, not rushed.' }
      ]
    }
  ];

  function initPracticeScenarios() {
    const tabs = document.getElementById('practice-tabs');
    const body = document.getElementById('practice-body');
    if (!tabs || !body) return;

    function show(idx) {
      const sc = SCENARIOS[idx];
      tabs.querySelectorAll('.sc-tab').forEach((t, i) => t.classList.toggle('is-active', i === idx));
      body.innerHTML = `
        <h3 style="font-size:1.22rem;margin-bottom:0.35rem;">${sc.situation}</h3>
        <p style="font-size:0.9rem;color:var(--sq-text-muted);margin:0;">Tap an option to explore a possible outcome, then apply all 5 steps to decide what fits you best:</p>
        <div class="sc-options-grid">
          ${sc.options.map((o) => `
            <button type="button" class="sc-opt-card">
              <strong>${o.title}</strong>
              <span>${o.outcome}</span>
            </button>
          `).join('')}
        </div>
      `;
      body.querySelectorAll('.sc-opt-card').forEach((card) => {
        card.addEventListener('click', () => {
          body.querySelectorAll('.sc-opt-card').forEach((c) => c.classList.remove('is-active'));
          card.classList.add('is-active');
        });
      });
    }

    SCENARIOS.forEach((sc, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sc-tab${idx === 0 ? ' is-active' : ''}`;
      btn.textContent = sc.label;
      btn.addEventListener('click', () => show(idx));
      tabs.appendChild(btn);
    });
    show(0);
  }

  /* ---------------- 6. Lesson 2.3 Key Takeaways ---------------- */
  function initTakeaways() {
    const store = window.Module2Store;
    if (!store) return;
    const state = store.loadState();

    const TAKEAWAYS = [
      { id: 'l23-1', label: 'Takeaway 01', text: 'Critical thinking uses logic to examine information and understand the truth.' },
      { id: 'l23-2', label: 'Takeaway 02', text: 'Decision making means choosing between two or more options.' },
      { id: 'l23-3', label: 'Takeaway 03', text: 'Critical thinking helps us make better decisions.' },
      { id: 'l23-4', label: 'Takeaway 04', text: 'Following five logical steps helps us make thoughtful decisions.' },
      { id: 'l23-5', label: 'Takeaway 05', text: 'We can learn from every decision we make.' }
    ];

    const grid = document.getElementById('l23-takeaways');
    const miniFill = document.getElementById('l23-mini-fill');
    const miniPct = document.getElementById('l23-mini-pct');

    function sync() {
      const pct = store.getLessonPct(state, 'l3');
      if (miniFill) miniFill.style.width = `${pct}%`;
      if (miniPct) miniPct.textContent = `${pct}%`;
    }

    if (grid) {
      TAKEAWAYS.forEach((tk) => {
        const checked = state.l3Takeaways.includes(tk.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `m2-takeaway-card${checked ? ' is-checked' : ''}`;
        btn.innerHTML = `<span class="m2-tk-check">${CHECK_SVG}</span><div><strong>${tk.label}</strong><span>${tk.text}</span></div>`;
        btn.addEventListener('click', () => {
          btn.classList.toggle('is-checked');
          const i = state.l3Takeaways.indexOf(tk.id);
          if (i === -1) state.l3Takeaways.push(tk.id); else state.l3Takeaways.splice(i, 1);
          store.saveState(state);
          sync();
        });
        grid.appendChild(btn);
      });
    }
    sync();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('l23-year').textContent = new Date().getFullYear();
    initWarmup();
    initMechanic();
    initDecisionSteps();
    initWorksheet();
    initPracticeScenarios();
    initTakeaways();
    if (window.SkillQuestUI && window.SkillQuestUI.observeReveals) window.SkillQuestUI.observeReveals();
  });
})();
