/* ==========================================================================
   SkillQuest — Lesson 2.1 Interactive Logic
   4 Industrial Revolutions timeline, 15 Skills Discovery, 8-Intelligences
   Circular SVG Wheel, Smart Areas Checklist & Local Persistence.
   ========================================================================== */

(function () {
  const CHECK_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>`;

  /* ---------------- 1. Toy Toggle ---------------- */
  function initToyToggle() {
    const note = document.getElementById('toy-note');
    document.querySelectorAll('[data-toy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-toy]').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        const map = {
          handmade: 'Handmade toys carry craft and tradition — made individually by skilled hands!',
          machine: 'Machine-made toys are produced rapidly in large quantities inside factories!',
          both: 'Many learners today enjoy a mix of traditional handmade toys and modern machine-made ones!'
        };
        if (note) note.textContent = map[btn.dataset.toy] || '';
      });
    });
  }

  /* ---------------- 2. Four Industrial Revolutions ---------------- */
  const REVOLUTIONS = [
    {
      id: 'ir1',
      era: '18th Century',
      short: '1st Revolution',
      sub: 'Steam & Mills',
      badge: 'Stage 1 • First Industrial Revolution',
      title: 'The Birth of Machines & Steam Power',
      desc: 'Started in the 18th century. Machines began replacing purely manual work, transforming traditional village crafting into early factory manufacturing.',
      devs: ['Cotton mills', 'Steam engines', 'Trains'],
      impact: 'People started travelling further by train and working in early mills where steam powered new machines.',
      visual: `<svg viewBox="0 0 220 180" fill="none" aria-hidden="true">
        <rect x="28" y="88" width="136" height="46" rx="10" fill="#315DA8" stroke="#142D52" stroke-width="4"/>
        <rect x="116" y="48" width="48" height="44" rx="6" fill="#FF8066" stroke="#142D52" stroke-width="4"/>
        <rect x="44" y="54" width="22" height="36" rx="4" fill="#142D52"/>
        <circle cx="52" cy="36" r="12" fill="#FFFFFF" opacity="0.85"/><circle cx="72" cy="24" r="16" fill="#FFFFFF" opacity="0.7"/>
        <circle cx="60" cy="138" r="18" fill="#FFC857" stroke="#142D52" stroke-width="4"/>
        <circle cx="106" cy="138" r="18" fill="#FFC857" stroke="#142D52" stroke-width="4"/>
        <circle cx="148" cy="138" r="14" fill="#FFC857" stroke="#142D52" stroke-width="4"/>
        <line x1="16" y1="158" x2="204" y2="158" stroke="#142D52" stroke-width="5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'ir2',
      era: '19th Century',
      short: '2nd Revolution',
      sub: 'Electricity & Factories',
      badge: 'Stage 2 • Second Industrial Revolution',
      title: 'Electricity & Mass Production',
      desc: 'Started in the 19th century. Electricity powered factory assembly lines, allowing everyday goods to be produced rapidly and affordably.',
      devs: ['Electricity', 'Mass production of clothes', 'Cars & other goods'],
      impact: 'Factories operated faster with electric power, making clothes, vehicles, and household items widely available.',
      visual: `<svg viewBox="0 0 220 180" fill="none" aria-hidden="true">
        <rect x="24" y="122" width="172" height="22" rx="11" fill="#142D52"/>
        <circle cx="48" cy="133" r="6" fill="#FFC857"/><circle cx="110" cy="133" r="6" fill="#FFC857"/><circle cx="172" cy="133" r="6" fill="#FFC857"/>
        <rect x="44" y="88" width="38" height="34" rx="6" fill="#FF8066" stroke="#142D52" stroke-width="3.5"/>
        <rect x="94" y="88" width="38" height="34" rx="6" fill="#1FA8A0" stroke="#142D52" stroke-width="3.5"/>
        <rect x="144" y="88" width="38" height="34" rx="6" fill="#315DA8" stroke="#142D52" stroke-width="3.5"/>
        <path d="M114 20L94 54H112L102 80L132 44H114L124 20Z" fill="#FFC857" stroke="#142D52" stroke-width="3.5" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: 'ir3',
      era: '20th Century',
      short: '3rd Revolution',
      sub: 'Computers & Internet',
      badge: 'Stage 3 • Third Industrial Revolution',
      title: 'Computers, Internet & Automation',
      desc: 'Started in the 20th century. Computers and the internet brought digital speed to offices, banks, and everyday services.',
      devs: ['Computers', 'Internet', 'Machines for simple jobs (like ATMs)'],
      impact: 'Information moved globally in seconds, and automated machines began helping with everyday tasks like banking at ATMs.',
      visual: `<svg viewBox="0 0 220 180" fill="none" aria-hidden="true">
        <rect x="34" y="34" width="116" height="84" rx="12" fill="#315DA8" stroke="#142D52" stroke-width="4"/>
        <rect x="46" y="46" width="92" height="60" rx="6" fill="#EAF3FF"/>
        <path d="M64 78L82 62L98 76L120 56" stroke="#1FA8A0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="74" y="118" width="36" height="16" fill="#142D52"/>
        <rect x="56" y="134" width="72" height="10" rx="5" fill="#142D52"/>
        <rect x="148" y="64" width="46" height="80" rx="8" fill="#FFC857" stroke="#142D52" stroke-width="4"/>
        <rect x="157" y="76" width="28" height="20" rx="3" fill="#FFFFFF"/>
        <rect x="157" y="106" width="28" height="10" rx="2" fill="#142D52"/>
      </svg>`
    },
    {
      id: 'ir4',
      era: '21st Century • NOW',
      short: '4th Revolution',
      sub: 'Industry 4.0',
      badge: 'Stage 4 • Fourth Industrial Revolution (We All Are Here!)',
      title: 'Robots, Smart Tech & Connected World',
      desc: 'Started in the 21st century. Also called Industry 4.0, it connects the entire world through smart devices, internet-based jobs, and intelligent robotics.',
      devs: ['Robots for human jobs', 'Internet-based jobs', 'Connected devices', 'Global connectivity'],
      impact: 'New digital careers emerge every year — making adaptability, self-learning, and digital fluency essential!',
      img: 'assets/industry-4-0.jpg'
    }
  ];

  function initRevolutions() {
    const tabsEl = document.getElementById('ir-tabs');
    const panelEl = document.getElementById('ir-panel');
    if (!tabsEl || !panelEl) return;

    function renderPanel(idx) {
      const r = REVOLUTIONS[idx];
      tabsEl.querySelectorAll('.ir-tab').forEach((t, i) => t.classList.toggle('is-active', i === idx));
      const visualMarkup = r.img
        ? `<img src="${r.img}" alt="Industry 4.0 connected smart devices and robotics" />`
        : r.visual;
      panelEl.innerHTML = `
        <div>
          <span class="ir-panel-badge">${r.badge}</span>
          <h3>${r.title}</h3>
          <p>${r.desc}</p>
          <div class="ir-dev-chips">${r.devs.map((d) => `<span class="ir-chip">${d}</span>`).join('')}</div>
          <p style="margin:0; font-size:0.92rem; background:#FFF8EB; padding:0.85rem 1rem; border-radius:14px; border-left:4px solid #FFC857;">
            <strong>How life changed:</strong> ${r.impact}
          </p>
        </div>
        <div class="ir-visual-stage">${visualMarkup}</div>
      `;
    }

    REVOLUTIONS.forEach((r, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ir-tab${idx === 3 ? ' is-active' : ''}`;
      btn.innerHTML = `<span class="ir-era">${r.era}</span><h4>${r.short}</h4><span class="ir-sub">${r.sub}</span>`;
      btn.addEventListener('click', () => renderPanel(idx));
      tabsEl.appendChild(btn);
    });

    renderPanel(3); // Start spotlighting Industry 4.0 ("We all are here!")
  }

  /* ---------------- 3. 15 Skills Needed in the 21st Century ---------------- */
  const C21_SKILLS = [
    { name: 'Typing skills', note: 'Fast, accurate written digital work' },
    { name: 'Hardware skills', note: 'Handling & fixing physical devices' },
    { name: 'Wood cutting skills', note: 'Skilled craft & carpentry trades' },
    { name: 'Needlework and weaving', note: 'Creative textile & tailoring craft' },
    { name: 'Digital fluency', note: 'Confident, smart use of tech tools' },
    { name: 'Basic computer skills', note: 'Everyday docs, files & navigation' },
    { name: 'Entrepreneurial skills', note: 'Spotting ideas & starting ventures' },
    { name: 'Creative thinking', note: 'Generating fresh, useful solutions' },
    { name: 'Critical thinking & problem-solving', note: 'Checking facts & solving issues' },
    { name: 'Computer programming languages', note: 'Building software & smart apps' },
    { name: 'Logical reasoning', note: 'Structured, clear step-by-step thinking' },
    { name: 'Communication skills', note: 'Speaking & listening clearly' },
    { name: 'Teamwork and collaboration', note: 'Working smoothly toward shared goals' },
    { name: 'Time management skills', note: 'Planning tasks & meeting deadlines' },
    { name: 'Self-learning skills', note: 'Staying curious & upskilling always' }
  ];

  function renderC21Skills() {
    const grid = document.getElementById('c21-skills-grid');
    if (!grid) return;
    C21_SKILLS.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'skill-disc-card';
      btn.innerHTML = `<span class="sd-check">${CHECK_SVG}</span><div><strong>${s.name}</strong><span>${s.note}</span></div>`;
      btn.addEventListener('click', () => btn.classList.toggle('is-selected'));
      grid.appendChild(btn);
    });
  }

  /* ---------------- 4. Interactive Circular 8-Intelligences Wheel ---------------- */
  const INTELLIGENCES = [
    {
      key: 'picture',
      short: 'Picture',
      title: 'Picture Smart',
      sub: 'Visual-Spatial',
      color: '#315DA8',
      soft: '#EAF3FF',
      traits: [
        'Enjoy drawing, painting and visual arts',
        'Interpret pictures, graphs and charts well',
        'Recognise patterns easily',
        'Enjoy solving puzzles',
        'Remember information visually'
      ],
      example: 'Sketching room layouts or understanding maps and diagrams quickly.',
      careers: 'Graphic designer, architect, photographer, draughtsperson'
    },
    {
      key: 'word',
      short: 'Word',
      title: 'Word Smart',
      sub: 'Verbal-Linguistic',
      color: '#E65D41',
      soft: '#FFE6E0',
      traits: [
        'Enjoy reading and writing',
        'Remember written and spoken information',
        'Enjoy debates and persuasive speeches',
        'Explain things well',
        'Use humour when telling stories'
      ],
      example: 'Writing clear stories, presenting ideas, or helping friends understand notes.',
      careers: 'Teacher, writer, journalist, customer support specialist'
    },
    {
      key: 'logic',
      short: 'Logic',
      title: 'Logic Smart',
      sub: 'Logical-Mathematical',
      color: '#5A54D1',
      soft: '#EBEAFE',
      traits: [
        'Enjoy thinking about abstract ideas',
        'Like conducting scientific experiments',
        'Have problem-solving abilities',
        'Enjoy complex calculations and logical reasoning'
      ],
      example: 'Finding patterns in numbers, coding logic, or troubleshooting machines.',
      careers: 'Software developer, technician, accountant, data analyst'
    },
    {
      key: 'body',
      short: 'Body',
      title: 'Body Smart',
      sub: 'Bodily-Kinesthetic',
      color: '#D98F00',
      soft: '#FFF1CC',
      traits: [
        'Enjoy creating things with their hands',
        'Have good physical coordination',
        'Are skilled at dancing and sports',
        'Remember by doing rather than only hearing or seeing'
      ],
      example: 'Building models, repairing tools, yoga, sports, or hands-on crafts.',
      careers: 'Electrician, mechanic, carpenter, athlete, physiotherapist'
    },
    {
      key: 'music',
      short: 'Music',
      title: 'Music Smart',
      sub: 'Musical',
      color: '#B84C8F',
      soft: '#F9E6F2',
      traits: [
        'Enjoy singing and playing musical instruments',
        'Recognise musical patterns and tones easily',
        'Remember songs and melodies',
        'Understand musical structure, rhythm and notes'
      ],
      example: 'Picking up tunes quickly or keeping steady rhythm while learning.',
      careers: 'Musician, audio technician, music teacher, sound editor'
    },
    {
      key: 'people',
      short: 'People',
      title: 'People Smart',
      sub: 'Interpersonal',
      color: '#1FA8A0',
      soft: '#E0F7F5',
      traits: [
        'Communicate well verbally and non-verbally',
        'Understand situations from different perspectives',
        'Build positive relationships',
        'Resolve conflicts in group settings'
      ],
      example: 'Helping teammates cooperate smoothly during group projects.',
      careers: 'Sales executive, counsellor, HR assistant, hospitality host'
    },
    {
      key: 'self',
      short: 'Self',
      title: 'Self Smart',
      sub: 'Intrapersonal',
      color: '#2589D8',
      soft: '#E4F2FC',
      traits: [
        'Understand personal strengths and weaknesses',
        'Have self-awareness',
        'Enjoy analysing ideas',
        'Understand personal motivations and feelings'
      ],
      example: 'Setting personal goals, journaling, and planning your own study routine.',
      careers: 'Entrepreneur, researcher, planner, independent designer'
    },
    {
      key: 'nature',
      short: 'Nature',
      title: 'Nature Smart',
      sub: 'Naturalistic',
      color: '#22A06B',
      soft: '#E3F7EE',
      traits: [
        'Interested in botany, biology and zoology',
        'Enjoy categorising and organising information',
        'Like camping, gardening, hiking and exploring outdoors'
      ],
      example: 'Caring for plants, noticing weather/animal patterns, or organising collections.',
      careers: 'Agricultural technician, landscaper, environmental worker, botanist'
    }
  ];

  function initIntelligenceWheel() {
    const svg = document.getElementById('intel-wheel-svg');
    const detail = document.getElementById('intel-detail-card');
    if (!svg || !detail) return;

    const cx = 220, cy = 220, rOuter = 200, rInner = 68;
    const step = (Math.PI * 2) / INTELLIGENCES.length;

    function polar(r, angle) {
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    }

    function showDetail(idx) {
      const it = INTELLIGENCES[idx];
      svg.querySelectorAll('.wheel-slice').forEach((s, i) => s.classList.toggle('is-active', i === idx));
      detail.style.setProperty('--i-color', it.color);
      detail.style.setProperty('--i-soft', it.soft);
      detail.innerHTML = `
        <div class="intel-detail-head">
          <div class="intel-icon-badge" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.8 8.5L22 9.3L16.5 14L18.2 21L12 17.3L5.8 21L7.5 14L2 9.3L9.2 8.5L12 2Z"/></svg>
          </div>
          <div>
            <span>${it.sub}</span>
            <h3>${it.title}</h3>
          </div>
        </div>
        <ul class="intel-list">${it.traits.map((t) => `<li><strong style="color:${it.color};">&#10003;</strong><span>${t}</span></li>`).join('')}</ul>
        <div class="intel-meta-row">
          <div class="intel-meta-box"><strong>Relatable Example</strong>${it.example}</div>
          <div class="intel-meta-box"><strong>Illustrative Careers</strong>${it.careers}</div>
        </div>
      `;
    }

    INTELLIGENCES.forEach((it, idx) => {
      const a0 = -Math.PI / 2 + idx * step;
      const a1 = a0 + step;
      const [x1, y1] = polar(rOuter, a0);
      const [x2, y2] = polar(rOuter, a1);
      const [x3, y3] = polar(rInner, a1);
      const [x4, y4] = polar(rInner, a0);
      const pathD = `M ${x1} ${y1} A ${rOuter} ${rOuter} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${rInner} ${rInner} 0 0 0 ${x4} ${y4} Z`;

      const slice = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      slice.setAttribute('d', pathD);
      slice.setAttribute('fill', it.color);
      slice.setAttribute('stroke', '#FFFFFF');
      slice.setAttribute('stroke-width', '3');
      slice.setAttribute('class', `wheel-slice${idx === 0 ? ' is-active' : ''}`);
      slice.setAttribute('tabindex', '0');
      slice.setAttribute('role', 'button');
      slice.setAttribute('aria-label', `${it.title} (${it.sub})`);
      slice.addEventListener('click', () => showDetail(idx));
      slice.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showDetail(idx); }
      });
      svg.appendChild(slice);

      const mid = (a0 + a1) / 2;
      const [lx, ly] = polar((rOuter + rInner) / 2 + 4, mid);
      const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      txt.setAttribute('x', lx);
      txt.setAttribute('y', ly);
      txt.setAttribute('class', 'wheel-label');
      txt.textContent = it.short;
      svg.appendChild(txt);
    });

    // Center hub
    const hub = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    hub.setAttribute('cx', cx); hub.setAttribute('cy', cy); hub.setAttribute('r', rInner - 4);
    hub.setAttribute('fill', '#142D52'); hub.setAttribute('stroke', '#FFFFFF'); hub.setAttribute('stroke-width', '4');
    svg.appendChild(hub);
    const hubTxt1 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    hubTxt1.setAttribute('x', cx); hubTxt1.setAttribute('y', cy - 8);
    hubTxt1.setAttribute('text-anchor', 'middle'); hubTxt1.setAttribute('fill', '#FFC857');
    hubTxt1.setAttribute('font-family', 'Poppins, sans-serif'); hubTxt1.setAttribute('font-size', '13'); hubTxt1.setAttribute('font-weight', '800');
    hubTxt1.textContent = '8 TYPES OF';
    const hubTxt2 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    hubTxt2.setAttribute('x', cx); hubTxt2.setAttribute('y', cy + 12);
    hubTxt2.setAttribute('text-anchor', 'middle'); hubTxt2.setAttribute('fill', '#FFFFFF');
    hubTxt2.setAttribute('font-family', 'Poppins, sans-serif'); hubTxt2.setAttribute('font-size', '12'); hubTxt2.setAttribute('font-weight', '700');
    hubTxt2.textContent = 'SMARTNESS';
    svg.appendChild(hubTxt1); svg.appendChild(hubTxt2);

    showDetail(0);
  }

  /* ---------------- 5. Smart Areas Self-Discovery Checklist ---------------- */
  function renderSmartDiscovery() {
    const grid = document.getElementById('smart-discovery-grid');
    if (!grid) return;

    INTELLIGENCES.forEach((it) => {
      const card = document.createElement('div');
      card.className = 'smart-cat-card';
      const countId = `sc-${it.key}`;
      card.innerHTML = `<h4 style="color:${it.color};">${it.title}<span id="${countId}" class="smart-cat-count">0</span></h4>`;
      it.traits.forEach((trait) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'smart-check-btn';
        btn.innerHTML = `<span>&#9744;</span><span>${trait}</span>`;
        btn.addEventListener('click', () => {
          const sel = btn.classList.toggle('is-selected');
          btn.querySelector('span').textContent = sel ? '☑' : '☐';
          const cnt = card.querySelectorAll('.is-selected').length;
          document.getElementById(countId).textContent = cnt;
        });
        card.appendChild(btn);
      });
      grid.appendChild(card);
    });
  }

  /* ---------------- 6. Notes & Takeaways ---------------- */
  function initNotesAndTakeaways() {
    const store = window.Module2Store;
    if (!store) return;
    const state = store.loadState();

    // Thinking box note
    const c21 = document.getElementById('c21-ways');
    const c21Saved = document.getElementById('c21-saved');
    if (c21) {
      c21.value = state.notes.c21Ways || '';
      let t;
      c21.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(() => {
          state.notes.c21Ways = c21.value;
          store.saveState(state);
          if (c21Saved) c21Saved.style.display = 'inline-block';
        }, 300);
      });
    }

    // Smart Areas Q1/Q2
    const q1 = document.getElementById('smart-q1');
    const q2 = document.getElementById('smart-q2');
    const saveSmart = document.getElementById('save-smart-btn');
    const smartSaved = document.getElementById('smart-saved');
    if (q1) q1.value = state.notes.smartQ1 || '';
    if (q2) q2.value = state.notes.smartQ2 || '';
    if (saveSmart) {
      saveSmart.addEventListener('click', () => {
        state.notes.smartQ1 = q1 ? q1.value : '';
        state.notes.smartQ2 = q2 ? q2.value : '';
        store.saveState(state);
        if (smartSaved) smartSaved.style.display = 'inline-block';
        if (window.SkillQuestUI && window.SkillQuestUI.showToast) window.SkillQuestUI.showToast('Smart Areas reflection saved!');
      });
    }

    // Key Takeaways (5)
    const TAKEAWAYS = [
      { id: 'l21-1', label: 'Takeaway 01', text: '21st-century employability skills are essential for today’s working world.' },
      { id: 'l21-2', label: 'Takeaway 02', text: 'Industrial revolutions have changed industries and workplaces.' },
      { id: 'l21-3', label: 'Takeaway 03', text: 'Regular skill assessment supports career development.' },
      { id: 'l21-4', label: 'Takeaway 04', text: 'Understanding your abilities helps you plan your learning.' },
      { id: 'l21-5', label: 'Takeaway 05', text: 'Developing relevant skills can help you grow in a job or business.' }
    ];
    const grid = document.getElementById('l21-takeaways');
    const miniFill = document.getElementById('l21-mini-fill');
    const miniPct = document.getElementById('l21-mini-pct');

    function sync() {
      const pct = store.getLessonPct(state, 'l1');
      if (miniFill) miniFill.style.width = `${pct}%`;
      if (miniPct) miniPct.textContent = `${pct}%`;
    }

    if (grid) {
      TAKEAWAYS.forEach((tk) => {
        const checked = state.l1Takeaways.includes(tk.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `m2-takeaway-card${checked ? ' is-checked' : ''}`;
        btn.innerHTML = `<span class="m2-tk-check">${CHECK_SVG}</span><div><strong>${tk.label}</strong><span>${tk.text}</span></div>`;
        btn.addEventListener('click', () => {
          btn.classList.toggle('is-checked');
          const i = state.l1Takeaways.indexOf(tk.id);
          if (i === -1) state.l1Takeaways.push(tk.id); else state.l1Takeaways.splice(i, 1);
          store.saveState(state);
          sync();
        });
        grid.appendChild(btn);
      });
    }
    sync();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('l21-year').textContent = new Date().getFullYear();
    initToyToggle();
    initRevolutions();
    renderC21Skills();
    initIntelligenceWheel();
    renderSmartDiscovery();
    initNotesAndTakeaways();
    if (window.SkillQuestUI && window.SkillQuestUI.observeReveals) window.SkillQuestUI.observeReveals();
  });
})();
