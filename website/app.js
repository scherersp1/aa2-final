'use strict';

// ── Unit metadata ──────────────────────────────────────────────────────────
const UNITS = [
  { slug: '01_radicals_complex_numbers',    name: 'Radicals & Complex Numbers',      chapter: 'Ch 6',  group: 'algebra' },
  { slug: '02_quadratic_functions',         name: 'Quadratic Functions',              chapter: 'Ch 7',  group: 'algebra' },
  { slug: '03_polynomial_equations_variation', name: 'Polynomial Equations & Variation', chapter: 'Ch 8', group: 'algebra' },
  { slug: '04_rational_functions',          name: 'Rational Functions',               chapter: '',      group: 'algebra' },
  { slug: '05_conic_sections',              name: 'Conic Sections',                   chapter: 'Ch 9',  group: 'trig' },
  { slug: '06_logarithms_exponentials',     name: 'Logarithms & Exponentials',        chapter: 'Ch 10', group: 'trig' },
  { slug: '07_triangle_trigonometry',       name: 'Triangle Trigonometry',            chapter: 'Ch 12', group: 'trig' },
  { slug: '08_trig_graphing',               name: 'Trig Graphing',                    chapter: 'Ch 13', group: 'trig' },
];

// ── Math-safe markdown renderer ────────────────────────────────────────────
function renderMath(src) {
  if (!src) return '';
  const slots = [];
  let n = 0;

  // Extract display math $$...$$
  let s = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
    const key = `\x02DISP${n++}\x03`;
    slots.push({ key, tex, display: true });
    return key;
  });

  // Extract inline math $...$  (not preceded by another $)
  s = s.replace(/(?<!\$)\$(?!\$)([^$\n]+?)\$/g, (_, tex) => {
    const key = `\x02INLN${n++}\x03`;
    slots.push({ key, tex, display: false });
    return key;
  });

  // Parse markdown (keys are plain ASCII so marked won't mangle them)
  let html = marked.parse(s);

  // Restore math
  for (const { key, tex, display } of slots) {
    let rendered;
    try {
      rendered = katex.renderToString(tex.trim(), { displayMode: display, throwOnError: false, trust: true });
    } catch {
      rendered = `<span style="color:var(--red)">${esc(tex)}</span>`;
    }
    html = html.split(key).join(rendered);
  }

  return html;
}

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ── Navigation ─────────────────────────────────────────────────────────────
function buildNav() {
  const algebraEl = document.getElementById('nav-algebra');
  const trigEl    = document.getElementById('nav-trig');

  for (const u of UNITS) {
    const a = document.createElement('a');
    a.className   = 'nav-item';
    a.href        = `#/unit/${u.slug}`;
    a.dataset.nav = u.slug;
    a.innerHTML   = `<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${u.name}</span>${u.chapter ? `<span class="nav-ch">${u.chapter}</span>` : ''}`;
    (u.group === 'algebra' ? algebraEl : trigEl).appendChild(a);
  }
}

function syncNav() {
  const hash = location.hash || '#/';
  document.querySelectorAll('.nav-item').forEach(a => {
    a.classList.remove('active');
    const key = a.dataset.nav;
    if (!key) return;
    if (key === 'flashcards' && hash.startsWith('#/flashcards')) a.classList.add('active');
    else if (key === 'quiz'       && hash.startsWith('#/quiz'))       a.classList.add('active');
    else if (hash.includes(key))                                      a.classList.add('active');
  });
}

// ── Router ─────────────────────────────────────────────────────────────────
async function route() {
  const hash = location.hash || '#/';
  syncNav();
  const content = document.getElementById('content');
  content.innerHTML = '<div class="loading">Loading…</div>';
  document.getElementById('main').scrollTop = 0;

  const unitMatch = hash.match(/^#\/unit\/([^/]+)\/?(.*)$/);
  if (unitMatch) { await renderUnitPage(unitMatch[1], unitMatch[2] || 'notes'); return; }
  if (hash.startsWith('#/flashcards'))  { await renderFlashcards(); return; }
  if (hash.startsWith('#/quiz'))        { await renderQuiz();       return; }
  renderHome();
}

// ── Home ───────────────────────────────────────────────────────────────────
function renderHome() {
  const card = u => `
    <a class="unit-card" href="#/unit/${u.slug}">
      <div class="unit-card-top">
        <span class="unit-num">${u.slug.slice(0, 2)}</span>
        ${u.chapter ? `<span class="unit-ch-badge">${u.chapter}</span>` : ''}
      </div>
      <div class="unit-name">${u.name}</div>
      <div class="unit-arrow">Notes · Problems · Answers →</div>
    </a>`;

  const algebraUnits = UNITS.filter(u => u.group === 'algebra');
  const trigUnits    = UNITS.filter(u => u.group === 'trig');

  document.getElementById('content').innerHTML = `
    <div class="home-intro">
      <h1 class="home-title">AA2 Final Exam Guide</h1>
      <p class="home-sub">Advanced Algebra 2 &amp; Trig — Belmont Hill — All 8 units, Chapters 6–13</p>
    </div>
    <p class="section-label">Algebra (Ch 6–8 + Rational Functions)</p>
    <div class="unit-grid">${algebraUnits.map(card).join('')}</div>
    <p class="section-label">Functions &amp; Trig (Ch 9–13)</p>
    <div class="unit-grid">${trigUnits.map(card).join('')}</div>
  `;
}

// ── Unit page ──────────────────────────────────────────────────────────────
async function renderUnitPage(slug, tab) {
  const unit = UNITS.find(u => u.slug === slug);
  if (!unit) { document.getElementById('content').innerHTML = `<p>Unit not found: <code>${esc(slug)}</code></p>`; return; }

  const tabs   = ['notes', 'problems', 'answers'];
  const active = tabs.includes(tab) ? tab : 'notes';
  const fileMap = { notes: 'notes.md', problems: 'problems.md', answers: 'answers.md' };

  let text;
  try {
    const res = await fetch(`../${slug}/${fileMap[active]}`);
    if (!res.ok) throw new Error(res.status);
    text = await res.text();
  } catch {
    document.getElementById('content').innerHTML = `
      <div class="loading">
        Could not load <code>${fileMap[active]}</code>.<br><br>
        Run this from the <code>Alg 2 final/</code> folder:<br>
        <code>python -m http.server 8000</code><br>
        then open <a href="http://localhost:8000/website/" target="_blank">localhost:8000/website/</a>
      </div>`;
    return;
  }

  const tabBar = tabs.map(t => `
    <a class="tab ${t === active ? 'active' : ''}" href="#/unit/${slug}/${t}">${t.charAt(0).toUpperCase() + t.slice(1)}</a>
  `).join('');

  document.getElementById('content').innerHTML = `
    <div class="page-header">
      <p class="breadcrumb"><a href="#/">Home</a> › ${unit.name}</p>
      <h1 class="page-title">${unit.name}</h1>
      ${unit.chapter ? `<p class="page-meta">${unit.chapter}</p>` : ''}
    </div>
    <div class="tab-bar">${tabBar}</div>
    <div class="prose">${renderMath(text)}</div>
  `;
}

// ── Flashcards ─────────────────────────────────────────────────────────────
let _allCards = null;
let _fcCards  = [];
let _fcIdx    = 0;
let _fcUnit   = 'all';
let _fcType   = 'all';

async function renderFlashcards() {
  if (!_allCards) {
    try {
      const res = await fetch('../00_flashcards_full.json');
      if (!res.ok) throw new Error(res.status);
      _allCards = await res.json();
    } catch {
      document.getElementById('content').innerHTML = `
        <div class="loading">Could not load flashcards.<br><br>
        Run <code>python -m http.server 8000</code> from the <code>Alg 2 final/</code> folder.</div>`;
      return;
    }
  }
  _applyFcFilter();
}

function _applyFcFilter() {
  _fcCards = _allCards.filter(c => {
    const uMatch = _fcUnit === 'all' || c.unit === UNITS.find(u => u.slug === _fcUnit)?.name;
    const tMatch = _fcType === 'all' || c.type === _fcType;
    return uMatch && tMatch;
  });
  if (_fcIdx >= _fcCards.length) _fcIdx = 0;
  _drawFc();
}

function _drawFc() {
  const card   = _fcCards[_fcIdx];
  const total  = _fcCards.length;
  const unitOpts = ['all', ...UNITS.map(u => u.slug)];
  const typeOpts = ['all', 'definition', 'formula', 'procedure', 'example'];

  const unitSel = `<select class="select" id="fc-unit" onchange="window._fcUnitChange(this.value)">
    ${unitOpts.map(v => `<option value="${v}" ${_fcUnit===v?'selected':''}>${v==='all'?'All Units':UNITS.find(u=>u.slug===v)?.name||v}</option>`).join('')}
  </select>`;
  const typeSel = `<select class="select" id="fc-type" onchange="window._fcTypeChange(this.value)">
    ${typeOpts.map(v => `<option value="${v}" ${_fcType===v?'selected':''}>${v==='all'?'All Types':v.charAt(0).toUpperCase()+v.slice(1)}</option>`).join('')}
  </select>`;

  const cardHTML = total === 0
    ? `<p style="color:var(--text-muted);padding:20px 0">No cards match this filter.</p>`
    : `
    <div class="flashcard-wrap" id="fc-card" onclick="document.getElementById('fc-card').classList.toggle('flipped')">
      <div class="flashcard-inner">
        <div class="fc-face front">
          <div class="fc-type-label">${card.type} · ${card.topic}</div>
          <div class="fc-text">${renderMath(card.front)}</div>
          <div class="fc-hint">Click to flip</div>
        </div>
        <div class="fc-face back">
          <div class="fc-type-label">${card.unit}</div>
          <div class="fc-text">${renderMath(card.back)}</div>
        </div>
      </div>
    </div>
    <div class="fc-nav">
      <button class="btn btn-secondary" onclick="window._fcPrev()">← Prev</button>
      <button class="btn btn-primary"   onclick="window._fcNext()">Next →</button>
      <button class="btn btn-ghost"     onclick="window._fcShuffle()">Shuffle</button>
    </div>`;

  document.getElementById('content').innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Flashcards</h1>
      <p class="page-meta">${_allCards.length} cards total</p>
    </div>
    <div class="fc-controls">
      ${unitSel}
      ${typeSel}
      ${total > 0 ? `<span class="fc-counter">${_fcIdx + 1} / ${total}</span>` : ''}
    </div>
    ${cardHTML}
  `;
}

window._fcUnitChange = v => { _fcUnit = v; _fcIdx = 0; _applyFcFilter(); };
window._fcTypeChange = v => { _fcType = v; _fcIdx = 0; _applyFcFilter(); };
window._fcPrev = () => { if (_fcIdx > 0) { _fcIdx--; _drawFc(); } };
window._fcNext = () => { if (_fcIdx < _fcCards.length - 1) { _fcIdx++; _drawFc(); } };
window._fcShuffle = () => {
  for (let i = _fcCards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [_fcCards[i], _fcCards[j]] = [_fcCards[j], _fcCards[i]];
  }
  _fcIdx = 0;
  _drawFc();
};

// ── Quiz ───────────────────────────────────────────────────────────────────
let _allQs    = null;
let _quizQs   = [];
let _quizIdx  = 0;
let _inQuiz   = false;

async function renderQuiz() {
  if (!_allQs) {
    try {
      const res = await fetch('../00_quiz_bank_full.json');
      if (!res.ok) throw new Error(res.status);
      _allQs = await res.json();
    } catch {
      document.getElementById('content').innerHTML = `
        <div class="loading">Could not load quiz bank.<br><br>
        Run <code>python -m http.server 8000</code> from the <code>Alg 2 final/</code> folder.</div>`;
      return;
    }
  }

  if (_inQuiz && _quizQs.length) { _drawQuestion(); return; }
  _drawSetup();
}

function _drawSetup() {
  _inQuiz = false;
  const unitOpts = ['all', ...UNITS.map(u => u.slug)];
  const diffOpts = ['all', 'easy', 'medium', 'hard'];

  document.getElementById('content').innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Practice Quiz</h1>
      <p class="page-meta">${_allQs.length} problems in the bank</p>
    </div>
    <div class="quiz-setup-card">
      <h2>Configure your quiz</h2>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Unit</label>
          <select class="select" id="q-unit">
            ${unitOpts.map(v => `<option value="${v}">${v==='all'?'All Units':UNITS.find(u=>u.slug===v)?.name||v}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Difficulty</label>
          <select class="select" id="q-diff">
            ${diffOpts.map(v => `<option value="${v}">${v==='all'?'All':v.charAt(0).toUpperCase()+v.slice(1)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Count</label>
          <select class="select" id="q-count">
            <option value="5">5</option>
            <option value="10" selected>10</option>
            <option value="20">20</option>
            <option value="all">All</option>
          </select>
        </div>
        <div class="form-group" style="justify-content:flex-end">
          <button class="btn btn-primary" onclick="window._startQuiz()">Start →</button>
        </div>
      </div>
    </div>
  `;
}

window._startQuiz = () => {
  const unitSlug = document.getElementById('q-unit').value;
  const diff     = document.getElementById('q-diff').value;
  const countVal = document.getElementById('q-count').value;

  let pool = _allQs.filter(q => {
    const unitName = UNITS.find(u => u.slug === unitSlug)?.name;
    const uMatch = unitSlug === 'all' || q.unit === unitName;
    const dMatch = diff === 'all' || q.difficulty === diff;
    return uMatch && dMatch;
  });

  // shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const n = countVal === 'all' ? pool.length : Math.min(+countVal, pool.length);
  _quizQs  = pool.slice(0, n);
  _quizIdx = 0;
  _inQuiz  = true;

  if (!_quizQs.length) {
    document.getElementById('content').innerHTML = `
      <div class="page-header"><h1 class="page-title">Practice Quiz</h1></div>
      <p style="color:var(--text-muted)">No questions match those filters.</p>
      <button class="btn btn-secondary" style="margin-top:16px" onclick="window._drawSetup()">← Back</button>`;
    return;
  }

  _drawQuestion();
};

function _drawQuestion() {
  const q = _quizQs[_quizIdx];
  const isLast = _quizIdx === _quizQs.length - 1;

  document.getElementById('content').innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Practice Quiz</h1>
    </div>
    <p class="quiz-progress">Question ${_quizIdx + 1} of ${_quizQs.length}</p>
    <div class="quiz-card">
      <div class="quiz-meta">
        <span class="badge badge-${q.difficulty}">${q.difficulty}</span>
        <span class="badge badge-unit">${q.unit}</span>
        <span class="badge badge-type">${q.topic}</span>
      </div>
      <div class="quiz-prompt prose">${renderMath(q.prompt)}</div>

      <div class="quiz-answer" id="q-answer">
        <div class="answer-label">Answer</div>
        <div class="prose">${renderMath(q.answer)}</div>
        <div class="key-concept">Key concept: ${esc(q.key_concept)}</div>
      </div>

      <div class="quiz-footer">
        <button class="btn btn-primary"   id="show-btn" onclick="window._showAnswer()">Show Answer</button>
        <button class="btn btn-secondary" id="next-btn" style="display:none" onclick="window._nextQuestion()">
          ${isLast ? 'Finish' : 'Next →'}
        </button>
        <button class="btn btn-ghost" onclick="window._drawSetup()">New Quiz</button>
      </div>
    </div>
  `;
}

window._showAnswer = () => {
  document.getElementById('q-answer').classList.add('visible');
  document.getElementById('show-btn').style.display = 'none';
  document.getElementById('next-btn').style.display = 'inline-flex';
};

window._nextQuestion = () => {
  if (_quizIdx < _quizQs.length - 1) {
    _quizIdx++;
    _drawQuestion();
  } else {
    _inQuiz = false;
    document.getElementById('content').innerHTML = `
      <div class="quiz-done">
        <h2>Quiz complete</h2>
        <p>You reviewed ${_quizQs.length} question${_quizQs.length !== 1 ? 's' : ''}.</p>
        <div class="btn-row">
          <button class="btn btn-primary"   onclick="_quizIdx=0;_inQuiz=true;_drawQuestion()">Review again</button>
          <button class="btn btn-secondary" onclick="window._drawSetup()">New quiz</button>
        </div>
      </div>`;
  }
};

window._drawSetup    = _drawSetup;
window._drawQuestion = _drawQuestion;

// ── Theme toggle ───────────────────────────────────────────────────────────
const html = document.documentElement;
const saved = localStorage.getItem('aa2-theme');
if (saved) {
  html.dataset.theme = saved;
  document.getElementById('sunIcon').style.display  = saved === 'dark' ? '' : 'none';
  document.getElementById('moonIcon').style.display = saved === 'dark' ? 'none' : '';
}
document.getElementById('themeToggle').addEventListener('click', () => {
  const dark = html.dataset.theme !== 'light';
  html.dataset.theme = dark ? 'light' : 'dark';
  document.getElementById('sunIcon').style.display  = dark ? 'none' : '';
  document.getElementById('moonIcon').style.display = dark ? '' : 'none';
  localStorage.setItem('aa2-theme', dark ? 'light' : 'dark');
});

// ── Boot ───────────────────────────────────────────────────────────────────
buildNav();
window.addEventListener('hashchange', route);
route();
