/* ── STATE ── */
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
let current = 0;

/* ── NAVIGATION ── */
function goTo(index) {
  if (index < 0 || index >= totalSlides) return;
  slides[current].classList.remove('active');
  current = index;
  slides[current].classList.add('active');
  updateUI();
}
function nextSlide() { goTo(current + 1); }
function prevSlide() { goTo(current - 1); }

/* ── UI UPDATE ── */
function updateUI() {
  const n = current + 1;
  document.getElementById('counter').textContent = `${n} / ${totalSlides}`;
  document.getElementById('slide-label').textContent = `${String(n).padStart(2, '0')} / ${totalSlides}`;

  const pct = totalSlides > 1 ? (current / (totalSlides - 1)) * 100 : 100;
  document.getElementById('progress-bar').style.width = pct + '%';

  document.getElementById('btn-prev').disabled  = current === 0;
  document.getElementById('btn-first').disabled = current === 0;
  document.getElementById('btn-next').disabled  = current === totalSlides - 1;
  document.getElementById('btn-last').disabled  = current === totalSlides - 1;

  const sec = slides[current].dataset.sec || '';
  document.getElementById('section-label').textContent = sec;
}

/* ── KEYBOARD ── */
document.addEventListener('keydown', e => {
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey ||
      e.target.closest?.('a[href], button, input, textarea, select, [contenteditable], [role="button"], [role="checkbox"], .ex-panel')) return;
  switch (e.key) {
    case 'ArrowRight': case 'ArrowDown': case ' ':
      e.preventDefault(); nextSlide(); break;
    case 'ArrowLeft': case 'ArrowUp':
      e.preventDefault(); prevSlide(); break;
    case 'Home': goTo(0); break;
    case 'End':  goTo(totalSlides - 1); break;
  }
});

/* ── FULLSCREEN ── */
function toggleFS() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
    document.getElementById('btn-fs').textContent = '✕';
  } else {
    document.exitFullscreen();
    document.getElementById('btn-fs').textContent = '⛶';
  }
}

/* ── INTERACTIVE CLICK CARDS ── */
function toggleCC(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('shown');
  el.style.borderColor = el.classList.contains('shown') ? 'var(--border-accent)' : 'var(--border)';
}

/* ── INTERACTIVE SLIDE 13: COUNTEREXAMPLE ── */
function revealSlide13Counter() {
  const row = document.getElementById('s13-fv-row');
  const box = document.getElementById('s13-counter-box');
  const lbl = document.getElementById('s13-btn-lbl');
  if (!box) return;
  const isShown = box.classList.contains('shown');
  if (isShown) {
    box.classList.remove('shown');
    if (row) row.classList.remove('row-alert');
    if (lbl) lbl.textContent = 'Señalar fila contraejemplo y ejemplo';
  } else {
    box.classList.add('shown');
    if (row) row.classList.add('row-alert');
    if (lbl) lbl.textContent = 'Ocultar contraejemplo';
  }
}

/* ── INTERACTIVE TETRATLÓN HIGHLIGHTS ── */
function toggleTetraMark(prefix) {
  const p = document.getElementById(prefix + '-p');
  const c = document.getElementById(prefix + '-c');
  const ind = document.getElementById(prefix + '-i');
  const leg = document.getElementById(prefix + '-legend');
  const btnTxt = document.getElementById(prefix + '-btn-text');

  if (!p) return;
  const isHigh = p.classList.contains('highlighted');
  if (isHigh) {
    p.classList.remove('highlighted');
    if (c) c.classList.remove('highlighted');
    if (ind) ind.classList.remove('highlighted');
    if (leg) leg.style.display = 'none';
    if (btnTxt) btnTxt.textContent = 'Mostrar Marcación Analítica';
  } else {
    p.classList.add('highlighted');
    if (c) c.classList.add('highlighted');
    if (ind) ind.classList.add('highlighted');
    if (leg) leg.style.display = 'flex';
    if (btnTxt) btnTxt.textContent = 'Ocultar Marcación';
  }
}

/* ── INTERACTIVE EXERCISES TABS & SOLUTIONS ── */
function switchExTab(exNum, letter) {
  const btns = document.querySelectorAll(`[id^="tab-btn-e${exNum}-"]`);
  const panes = document.querySelectorAll(`[id^="pane-e${exNum}-"]`);
  btns.forEach(b => b.classList.remove('active'));
  panes.forEach(p => p.classList.remove('active'));

  const targetBtn = document.getElementById(`tab-btn-e${exNum}-${letter}`);
  const targetPane = document.getElementById(`pane-e${exNum}-${letter}`);
  if (targetBtn) targetBtn.classList.add('active');
  if (targetPane) targetPane.classList.add('active');
}

function toggleExSol(exNum, letter) {
  const card = document.getElementById(`sol-e${exNum}-${letter}`);
  const btnLbl = document.getElementById(`btn-lbl-e${exNum}-${letter}`);
  const pane = document.getElementById(`pane-e${exNum}-${letter}`);
  if (!card) return;

  const isShown = card.classList.contains('shown');
  if (isShown) {
    card.classList.remove('shown');
    if (btnLbl) btnLbl.textContent = 'Mostrar solución razonada';
    if (pane) pane.querySelectorAll('.ex-opt-item').forEach(el => el.classList.remove('revealed-correct'));
  } else {
    card.classList.add('shown');
    if (btnLbl) btnLbl.textContent = 'Ocultar solución';
    if (pane) pane.querySelectorAll('.ex-opt-item[data-correct="true"]').forEach(el => el.classList.add('revealed-correct'));
  }
}

/* ── INIT ── */
updateUI();
