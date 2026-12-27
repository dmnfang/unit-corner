const root = document.getElementById("root");

const svg = d =>
  `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const FULL_ICON = svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />');
const HOME_ICON =
  '<svg width="24" height="24" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/></svg>';
const PLAY_ICON = svg('<path d="M8 5v14l11-7z" />');

/* Each activity card gets its own CLR mode color, in order */
const COLORS = ["flash", "reveal", "target", "vanish", "roll", "spell", "call", "beat", "bet", "flip"];

const actsFor = (g, u) =>
  ACTIVITIES.filter(a => a.units.some(([G, U]) => G === g && U === u));
const unitNums = g =>
  Object.keys(UNITS[g] || {}).map(Number).sort((a, b) => a - b);
const firstUnit = g =>
  unitNums(g).find(u => actsFor(g, u).length) || unitNums(g)[0];

function readHash() {
  const m = location.hash.match(/^#g(\d)-u(\d+)$/);
  if (m && GRADES.includes(+m[1]) && (UNITS[+m[1]] || {})[+m[2]]) {
    return { grade: +m[1], unit: +m[2] };
  }
  return { grade: GRADES[0], unit: firstUnit(GRADES[0]) };
}
let state = readHash();

/* replaceState keeps the choice in the URL, so Back from an activity returns here */
const saveState = () =>
  history.replaceState(null, "", `#g${state.grade}-u${state.unit}`);

function toggleFullscreen() {
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  } else {
    const el = document.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) req.call(el);
  }
}

/* ---------- Shell (built once) ---------- */
root.innerHTML = `<div class="app-shell"><div class="home-screen">
  <header class="app-header">
    <div class="brand">
      <a class="icon-btn" href="${HUB_URL}" aria-label="Back to ALTools">${HOME_ICON}</a>
      <span class="brand-name">Unit Corner</span>
    </div>
    <div class="header-actions">
      <button class="icon-btn" id="fs" aria-label="Full screen">${FULL_ICON}</button>
    </div>
  </header>
  <div class="panels-row">
    <section class="decks-panel unit-nav">
      <div class="unit-nav-head">
        <h2 class="panel-title">Grade</h2>
        <div class="group-tabs" id="tabs" role="tablist" aria-label="Grade"></div>
      </div>
      <div class="deck-grid unit-list" id="units"></div>
    </section>
    <section class="decks-panel unit-detail" id="detail"></section>
  </div>
</div></div>`;

const tabsEl = document.getElementById("tabs");
const unitsEl = document.getElementById("units");
const detailEl = document.getElementById("detail");

/* ---------- Left panel ---------- */
function renderTabs() {
  tabsEl.innerHTML = GRADES.map(g =>
    `<button class="group-pill${g === state.grade ? " active" : ""}" role="tab" data-g="${g}" aria-selected="${g === state.grade}" aria-label="Grade ${g}">${g}</button>`
  ).join("");
}

function renderUnits() {
  unitsEl.dataset.g = state.grade;
  unitsEl.innerHTML = unitNums(state.grade).map(u => {
    const n = actsFor(state.grade, u).length;
    const [title, sub] = UNITS[state.grade][u];
    return `<button class="deck-card unit-card${n ? "" : " off"}${u === state.unit ? " selected" : ""}" data-u="${u}"${n ? "" : " disabled"}>
      <div class="deck-card-header">
        <span class="deck-card-title">${title}</span><span class="unit-badge">${n}</span>
      </div>
      <div class="deck-preview">${sub}</div>
    </button>`;
  }).join("");
  const sel = unitsEl.querySelector(".selected");
  if (sel) sel.scrollIntoView({ block: "nearest" });
}

function markSelected() {
  unitsEl.querySelectorAll(".unit-card").forEach(c =>
    c.classList.toggle("selected", +c.dataset.u === state.unit));
}

/* ---------- Right panel ---------- */
function renderDetail() {
  const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const cards = actsFor(state.grade, state.unit).map((a, i) => `
    <a class="deck-card activity" href="${a.url}" style="--acc: var(--${COLORS[i % COLORS.length]})">
      <span class="activity-art">${PLAY_ICON}<img src="${a.img || "images/" + slug(a.title) + ".png"}" alt="" onerror="this.remove()"></span>
      <span class="activity-text">
        <span class="deck-card-title">${a.title}</span>
        <span class="activity-note">${a.note}</span>
      </span>
    </a>`).join("");
  detailEl.innerHTML = `<div class="deck-grid unit-grid">
    ${cards || '<p class="deck-grid-empty">Nothing here yet.</p>'}
  </div>`;
}

/* ---------- Events ---------- */
tabsEl.addEventListener("click", e => {
  const b = e.target.closest("[data-g]");
  if (!b || +b.dataset.g === state.grade) return;
  state = { grade: +b.dataset.g, unit: firstUnit(+b.dataset.g) };
  saveState();
  renderTabs();
  renderUnits();
  renderDetail();
});

unitsEl.addEventListener("click", e => {
  const c = e.target.closest("[data-u]");
  if (!c || c.disabled) return;
  state.unit = +c.dataset.u;
  saveState();
  markSelected();
  renderDetail();
});

document.getElementById("fs").addEventListener("click", toggleFullscreen);

renderTabs();
renderUnits();
renderDetail();
