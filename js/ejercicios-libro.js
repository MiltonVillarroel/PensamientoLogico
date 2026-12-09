/* ===================================================
   MOTOR INTERACTIVO — BANCO DEL LIBRO BASE (33 EJERCICIOS)
   Gestiona filtros por capítulo, búsqueda, autochequeos,
   pistas progresivas, subrayado analítico y progreso local.
   =================================================== */
(function () {
  const chapters = Array.isArray(window.PLP_CHAPTERS) ? window.PLP_CHAPTERS : [];
  const root = document.getElementById('exercises-root');
  const tabsNav = document.getElementById('chapter-tabs');
  const searchInput = document.getElementById('search-input');
  const progressCountEl = document.getElementById('progress-count');
  const progressFillEl = document.getElementById('progress-fill');
  const progressTrackEl = document.getElementById('progress-track');
  const btnHlAll = document.getElementById('btn-toggle-highlights-all');
  const btnSolAll = document.getElementById('btn-toggle-solutions-all');
  const btnReset = document.getElementById('btn-reset-progress');
  const btnScrollTop = document.getElementById('btn-scroll-top');

  if (!root || !chapters.length) return;

  const STORAGE_KEY = 'plp-book-bank-v1';
  const allExercises = chapters.flatMap(ch => ch.exercises);
  const totalExercises = allExercises.length;

  let activeChapter = 'all';
  let searchQuery = '';
  let allHighlightsOn = false;
  let allSolutionsOn = false;
  let resetPending = false;
  let resetTimer = null;

  let savedAnswers = loadSavedAnswers();

  function loadSavedAnswers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (_) {}
    return {};
  }

  function persistAnswers() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedAnswers));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function stripHtml(html) {
    return String(html || '').replace(/<[^>]+>/g, ' ');
  }

  function buildSearchBlob(ch, ex) {
    const pieces = [
      ch.title, ch.roman, ex.numLabel, ex.title, ex.page, ex.citation,
      ex.warnBadge || '',
      ex.meaning.context, ex.meaning.plain,
      ...(ex.meaning.glossary || []).map(g => `${g.term} ${g.def}`),
      stripHtml(ex.annotatedHtml),
      ...(ex.consignas || []),
      ...(ex.solutionSteps || []).map(s => `${s.inciso} ${s.text}`),
      ex.caveat || ''
    ];
    return normalizeText(pieces.join(' '));
  }

  const searchIndex = new Map();
  chapters.forEach(ch => {
    ch.exercises.forEach(ex => {
      searchIndex.set(ex.id, buildSearchBlob(ch, ex));
    });
  });

  function isExerciseSolved(ex) {
    if (!ex.checks || !ex.checks.length) return false;
    return ex.checks.every((chk, ci) => {
      const key = `${ex.id}:${ci}`;
      const pickedIdx = savedAnswers[key];
      return typeof pickedIdx === 'number' && chk.options[pickedIdx] && chk.options[pickedIdx].correct;
    });
  }

  function updateProgressUI() {
    const solvedCount = allExercises.reduce((acc, ex) => acc + (isExerciseSolved(ex) ? 1 : 0), 0);
    const pct = totalExercises ? Math.round((solvedCount / totalExercises) * 100) : 0;
    if (progressCountEl) {
      progressCountEl.textContent = `${solvedCount} / ${totalExercises} ejercicios (${pct}%)`;
    }
    if (progressFillEl) {
      progressFillEl.style.width = `${pct}%`;
    }
    if (progressTrackEl) {
      progressTrackEl.setAttribute('aria-valuemax', String(totalExercises));
      progressTrackEl.setAttribute('aria-valuenow', String(solvedCount));
    }
  }

  function renderTabs() {
    const pills = [
      { id: 'all', label: `Todos (${totalExercises})` },
      ...chapters.map(ch => ({
        id: ch.id,
        label: `Cap. ${ch.roman} · ${ch.exercises.length}`
      }))
    ];
    tabsNav.innerHTML = pills.map(p => `
      <button type="button"
              class="chap-tab${activeChapter === p.id ? ' active' : ''}"
              data-chap="${escapeHtml(p.id)}"
              aria-pressed="${activeChapter === p.id ? 'true' : 'false'}">
        ${escapeHtml(p.label)}
      </button>
    `).join('');
  }

  function renderCheckCard(ex, chk, ci) {
    const key = `${ex.id}:${ci}`;
    const pickedIdx = typeof savedAnswers[key] === 'number' ? savedAnswers[key] : null;
    const pickedOpt = pickedIdx !== null ? chk.options[pickedIdx] : null;

    const optsHtml = chk.options.map((opt, oi) => {
      let cls = 'quiz-opt-btn';
      if (pickedIdx === oi) {
        cls += opt.correct ? ' is-correct' : ' is-wrong';
      }
      return `
        <button type="button"
                class="${cls}"
                data-ex-id="${escapeHtml(ex.id)}"
                data-check-idx="${ci}"
                data-opt-idx="${oi}">
          ${escapeHtml(opt.label)}
        </button>`;
    }).join('');

    let feedbackHtml = '';
    if (pickedOpt) {
      feedbackHtml = `
        <div class="quiz-feedback show ${pickedOpt.correct ? 'ok' : 'bad'}" role="status">
          <strong>${pickedOpt.correct ? '✓ Correcto:' : '✗ Revisa este punto:'}</strong> ${escapeHtml(pickedOpt.feedback)}
        </div>`;
    } else {
      feedbackHtml = '<div class="quiz-feedback" role="status"></div>';
    }

    return `
      <div class="quiz-card">
        <div class="quiz-q">${escapeHtml(chk.question)}</div>
        <div class="quiz-opts">${optsHtml}</div>
        ${feedbackHtml}
      </div>`;
  }

  function renderExerciseCard(ex) {
    const solved = isExerciseSolved(ex);
    const glossaryHtml = (ex.meaning.glossary || []).map(g => `
      <span class="glossary-chip"><strong>${escapeHtml(g.term)}:</strong> ${escapeHtml(g.def)}</span>
    `).join('');

    const consignasHtml = (ex.consignas || []).map(c => `<li>${escapeHtml(c)}</li>`).join('');
    const checksHtml = (ex.checks || []).map((chk, ci) => renderCheckCard(ex, chk, ci)).join('');

    const hintsButtonsHtml = (ex.hints || []).map((_, hi) => `
      <button type="button"
              class="btn-hint"
              data-hint-target="hint-${escapeHtml(ex.id)}-${hi}"
              aria-expanded="false">
        ${hi === 0 ? '💡 Pista 1 (Lectura)' : '🧭 Pista 2 (Método)'}
      </button>`).join('');

    const hintsPanelsHtml = (ex.hints || []).map((h, hi) => `
      <div class="hint-panel" id="hint-${escapeHtml(ex.id)}-${hi}">
        <strong>${hi === 0 ? 'Pista 1:' : 'Pista 2:'}</strong> ${escapeHtml(h)}
      </div>`).join('');

    const solStepsHtml = (ex.solutionSteps || []).map(st => `
      <div class="sol-step-row">
        <strong class="inciso">${escapeHtml(st.inciso)}</strong>
        <span>${escapeHtml(st.text)}</span>
      </div>`).join('');

    return `
      <article class="ex-card${solved ? ' is-solved' : ''}" id="${escapeHtml(ex.id)}">
        <header class="ex-header">
          <div>
            <div class="ex-badges">
              <span class="ex-badge-num">${escapeHtml(ex.numLabel)}</span>
              <span class="ex-badge-page">${escapeHtml(ex.page)}</span>
              ${ex.warnBadge ? `<span class="ex-badge-warn">⚠ ${escapeHtml(ex.warnBadge)}</span>` : ''}
            </div>
            <h3 class="ex-title">${escapeHtml(ex.title)}</h3>
          </div>
          <div class="ex-header-right">
            <span class="ex-status-pill" id="status-${escapeHtml(ex.id)}">
              ${solved ? '✓ Autochequeo completo' : 'Pendiente de práctica'}
            </span>
          </div>
        </header>

        <div class="ex-body">
          <!-- 1. TEXTO COMPLETO DEL LIBRO BASE + CONSIGNAS -->
          <section class="quote-wrapper${allHighlightsOn ? ' highlights-on' : ''}" id="quote-${escapeHtml(ex.id)}">
            <div class="quote-topbar">
              <span class="block-label" style="margin-bottom:0;">1 · Texto completo del libro base y consignas</span>
              <button type="button"
                      class="btn-highlight-toggle${allHighlightsOn ? ' is-on' : ''}"
                      data-quote-id="quote-${escapeHtml(ex.id)}"
                      aria-pressed="${allHighlightsOn ? 'true' : 'false'}">
                ${allHighlightsOn ? '✓ Subrayado visible' : '🖍️ Resaltar estructura'}
              </button>
            </div>
            <blockquote class="quote-text">${ex.annotatedHtml}</blockquote>
            <p class="quote-source">Fuente: ${escapeHtml(ex.citation)}</p>
            <div class="hl-note-box">
              <strong>Guía de colores en este fragmento:</strong> ${escapeHtml(ex.highlightNote)}
            </div>
            <div class="consignas-box">
              <strong>Consignas originales de <em>Pensamiento Lógico-5</em>:</strong>
              <ul>${consignasHtml}</ul>
            </div>
          </section>

          <!-- 2. EXPLICACIÓN DEL TEXTO Y SU SIGNIFICADO -->
          <section class="meaning-box" aria-label="Explicación del texto y significado">
            <div class="block-label">2 · Explicación del texto y su significado</div>
            <div class="meaning-grid">
              <div class="meaning-item">
                <strong>Contexto del fragmento</strong>
                <p>${escapeHtml(ex.meaning.context)}</p>
              </div>
              <div class="meaning-item">
                <strong>¿Qué dice el texto?</strong>
                <p>${escapeHtml(ex.meaning.plain)}</p>
              </div>
            </div>
            ${glossaryHtml ? `<div class="glossary-row">${glossaryHtml}</div>` : ''}
            ${ex.supportCardHtml ? `<div class="support-card-box">${ex.supportCardHtml}</div>` : ''}
          </section>

          <!-- 3. PRÁCTICA INTERACTIVA GUIADA + PISTAS -->
          <section class="interactive-box" aria-label="Autochequeo guiado y pistas">
            <div class="block-label">3 · Resuélvelo paso a paso (autochequeo guiado)</div>
            <div class="quiz-grid">${checksHtml}</div>
          </section>

          <div class="scaffolding-row">
            ${hintsButtonsHtml}
            <button type="button"
                    class="btn-solution"
                    data-sol-target="sol-${escapeHtml(ex.id)}"
                    aria-expanded="${allSolutionsOn ? 'true' : 'false'}">
              ${allSolutionsOn ? '▲ Ocultar resolución completa' : '📖 Ver resolución completa paso a paso'}
            </button>
          </div>
          ${hintsPanelsHtml}

          <!-- 4. RESOLUCIÓN COMPLETA -->
          <section class="solution-panel${allSolutionsOn ? ' open' : ''}" id="sol-${escapeHtml(ex.id)}">
            <div class="block-label" style="margin-bottom:0;">4 · Resolución completa y justificación razonada</div>
            <pre class="logic-map">${escapeHtml(ex.logicMap)}</pre>
            <div class="sol-steps">${solStepsHtml}</div>
            ${ex.caveat ? `<div class="caveat-box"><strong>Precisión / trampa frecuente:</strong> ${escapeHtml(ex.caveat)}</div>` : ''}
          </section>
        </div>
      </article>`;
  }

  function renderWorkspace() {
    const q = normalizeText(searchQuery.trim());
    let renderedCount = 0;

    const html = chapters
      .filter(ch => activeChapter === 'all' || ch.id === activeChapter)
      .map(ch => {
        const filteredEx = ch.exercises.filter(ex => {
          if (!q) return true;
          return (searchIndex.get(ex.id) || '').includes(q);
        });
        if (!filteredEx.length) return '';
        renderedCount += filteredEx.length;

        return `
          <section class="chapter-section" id="section-${escapeHtml(ch.id)}">
            <header class="chapter-banner">
              <div class="chapter-kicker">Capítulo ${escapeHtml(ch.roman)} · ${escapeHtml(ch.pages)}</div>
              <h2 class="chapter-heading">${escapeHtml(ch.title)}</h2>
              <p class="chapter-summary">${escapeHtml(ch.summary)}</p>
              <div class="chapter-key-rule">${escapeHtml(ch.keyRule)}</div>
            </header>
            <div class="exercises-stack">
              ${filteredEx.map(renderExerciseCard).join('')}
            </div>
          </section>`;
      })
      .join('');

    if (renderedCount === 0) {
      root.innerHTML = `
        <div class="empty-state">
          <p><strong>No se encontraron ejercicios</strong> para tu búsqueda «${escapeHtml(searchQuery)}» en este filtro.</p>
          <button type="button" id="btn-clear-search" class="btn-utility" style="margin-top:0.85rem;">
            Mostrar todos los ejercicios (33)
          </button>
        </div>`;
      const clearBtn = document.getElementById('btn-clear-search');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          activeChapter = 'all';
          searchQuery = '';
          if (searchInput) searchInput.value = '';
          renderTabs();
          renderWorkspace();
        });
      }
      return;
    }

    root.innerHTML = html;
  }

  /* ===================================================
     EVENTOS DELEGADOS
     =================================================== */
  tabsNav.addEventListener('click', e => {
    const btn = e.target.closest('.chap-tab');
    if (!btn) return;
    activeChapter = btn.getAttribute('data-chap') || 'all';
    renderTabs();
    renderWorkspace();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      renderWorkspace();
    });
  }

  root.addEventListener('click', e => {
    // 1. Toggle subrayado de una cita
    const hlBtn = e.target.closest('.btn-highlight-toggle');
    if (hlBtn) {
      const qId = hlBtn.getAttribute('data-quote-id');
      const wrap = document.getElementById(qId);
      if (wrap) {
        const isNowOn = wrap.classList.toggle('highlights-on');
        hlBtn.classList.toggle('is-on', isNowOn);
        hlBtn.setAttribute('aria-pressed', String(isNowOn));
        hlBtn.textContent = isNowOn ? '✓ Subrayado visible' : '🖍️ Resaltar estructura';
      }
      return;
    }

    // 2. Selección en autochequeo
    const optBtn = e.target.closest('.quiz-opt-btn');
    if (optBtn) {
      const exId = optBtn.getAttribute('data-ex-id');
      const checkIdx = parseInt(optBtn.getAttribute('data-check-idx'), 10);
      const optIdx = parseInt(optBtn.getAttribute('data-opt-idx'), 10);
      const ex = allExercises.find(item => item.id === exId);
      if (!ex || Number.isNaN(checkIdx) || Number.isNaN(optIdx)) return;

      const chk = ex.checks[checkIdx];
      const chosen = chk && chk.options[optIdx];
      if (!chosen) return;

      savedAnswers[`${exId}:${checkIdx}`] = optIdx;
      persistAnswers();

      const quizCard = optBtn.closest('.quiz-card');
      if (quizCard) {
        quizCard.querySelectorAll('.quiz-opt-btn').forEach((b, i) => {
          b.classList.remove('is-correct', 'is-wrong');
          if (i === optIdx) {
            b.classList.add(chosen.correct ? 'is-correct' : 'is-wrong');
          }
        });
        const fb = quizCard.querySelector('.quiz-feedback');
        if (fb) {
          fb.className = `quiz-feedback show ${chosen.correct ? 'ok' : 'bad'}`;
          fb.innerHTML = `<strong>${chosen.correct ? '✓ Correcto:' : '✗ Revisa este punto:'}</strong> ${escapeHtml(chosen.feedback)}`;
        }
      }

      const card = document.getElementById(exId);
      const statusPill = document.getElementById(`status-${exId}`);
      const solved = isExerciseSolved(ex);
      if (card) card.classList.toggle('is-solved', solved);
      if (statusPill) statusPill.textContent = solved ? '✓ Autochequeo completo' : 'En progreso…';
      updateProgressUI();
      return;
    }

    // 3. Toggle pista
    const hintBtn = e.target.closest('.btn-hint');
    if (hintBtn) {
      const targetId = hintBtn.getAttribute('data-hint-target');
      const panel = document.getElementById(targetId);
      if (panel) {
        const isOpen = panel.classList.toggle('open');
        hintBtn.setAttribute('aria-expanded', String(isOpen));
      }
      return;
    }

    // 4. Toggle resolución completa
    const solBtn = e.target.closest('.btn-solution');
    if (solBtn) {
      const targetId = solBtn.getAttribute('data-sol-target');
      const panel = document.getElementById(targetId);
      if (panel) {
        const isOpen = panel.classList.toggle('open');
        solBtn.setAttribute('aria-expanded', String(isOpen));
        solBtn.textContent = isOpen ? '▲ Ocultar resolución completa' : '📖 Ver resolución completa paso a paso';
      }
    }
  });

  // Botones globales de barra superior
  if (btnHlAll) {
    btnHlAll.addEventListener('click', () => {
      allHighlightsOn = !allHighlightsOn;
      btnHlAll.setAttribute('aria-pressed', String(allHighlightsOn));
      btnHlAll.textContent = allHighlightsOn ? '✓ Subrayados visibles' : '🖍️ Subrayar todos';
      root.querySelectorAll('.quote-wrapper').forEach(w => w.classList.toggle('highlights-on', allHighlightsOn));
      root.querySelectorAll('.btn-highlight-toggle').forEach(b => {
        b.classList.toggle('is-on', allHighlightsOn);
        b.setAttribute('aria-pressed', String(allHighlightsOn));
        b.textContent = allHighlightsOn ? '✓ Subrayado visible' : '🖍️ Resaltar estructura';
      });
    });
  }

  if (btnSolAll) {
    btnSolAll.addEventListener('click', () => {
      allSolutionsOn = !allSolutionsOn;
      btnSolAll.setAttribute('aria-pressed', String(allSolutionsOn));
      btnSolAll.textContent = allSolutionsOn ? '▲ Cerrar soluciones' : '📖 Abrir soluciones';
      root.querySelectorAll('.solution-panel').forEach(p => p.classList.toggle('open', allSolutionsOn));
      root.querySelectorAll('.btn-solution').forEach(b => {
        b.setAttribute('aria-expanded', String(allSolutionsOn));
        b.textContent = allSolutionsOn ? '▲ Ocultar resolución completa' : '📖 Ver resolución completa paso a paso';
      });
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      if (!resetPending) {
        resetPending = true;
        btnReset.innerHTML = '<span>¿Confirmar reinicio?</span>';
        resetTimer = setTimeout(() => {
          resetPending = false;
          btnReset.innerHTML = '<span>Reiniciar avance</span>';
        }, 3500);
        return;
      }
      clearTimeout(resetTimer);
      resetPending = false;
      btnReset.innerHTML = '<span>Reiniciar avance</span>';
      savedAnswers = {};
      persistAnswers();
      updateProgressUI();
      renderWorkspace();
    });
  }

  if (btnScrollTop) {
    window.addEventListener('scroll', () => {
      btnScrollTop.classList.toggle('visible', window.scrollY > 360);
    }, { passive: true });
    btnScrollTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Inicializar vista
  renderTabs();
  renderWorkspace();
  updateProgressUI();

  if (window.location.hash) {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 120);
    }
  }
})();
