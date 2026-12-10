/* ── STATE ── */
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
let current = 0;

/* ── IMAGE PRELOAD ── */
function preloadSlideImage(idx) {
  if (idx < 0 || idx >= totalSlides) return;
  const img = slides[idx].querySelector('img.pdf-plate-img');
  if (!img) return;
  if (img.loading === 'lazy') img.loading = 'eager';
  const src = img.getAttribute('src');
  if (src && !img.complete) {
    const pre = new Image();
    pre.src = src;
  }
}

function preloadAround(idx) {
  preloadSlideImage(idx - 1);
  preloadSlideImage(idx);
  preloadSlideImage(idx + 1);
  preloadSlideImage(idx + 2);
}

/* ── NAVIGATION ── */
function goTo(index) {
  if (index < 0 || index >= totalSlides) return;
  slides[current].classList.remove('active');
  current = index;
  slides[current].classList.add('active');
  updateUI();
  preloadAround(current);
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

/* ── TOUCH SWIPE ── */
let touchStartX = null;
let touchStartY = null;
const presentationEl = document.getElementById('presentation');
if (presentationEl) {
  presentationEl.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) {
      touchStartX = null;
      touchStartY = null;
      return;
    }
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  presentationEl.addEventListener('touchend', e => {
    if (touchStartX === null || touchStartY === null || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    touchStartX = null;
    touchStartY = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  }, { passive: true });
}

/* ── FULLSCREEN ── */
function syncFSButton() {
  const fsBtn = document.getElementById('btn-fs');
  if (fsBtn) fsBtn.textContent = document.fullscreenElement ? '✕' : '⛶';
}

function toggleFS() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

document.addEventListener('fullscreenchange', syncFSButton);

/* ── INIT ── */
updateUI();
preloadAround(0);
syncFSButton();
