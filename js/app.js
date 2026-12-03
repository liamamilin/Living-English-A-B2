/* ==========================================================================
   Living English (活体英语) — Main Controller (Closed-Loop Self-Study Edition)
   ========================================================================== */

(function () {
  const DATA = window.BOOK_DATA;
  const Toys = window.BookToys;
  const Audio = window.BookAudio;

  const STORAGE_KEY = 'living_english_progress_v3';
  let completedStages = new Set(loadProgress());
  let currentView = 'cover';
  let cleanupCurrentView = null;

  const navEl = document.getElementById('growth-tree-nav');
  const canvasEl = document.getElementById('stage-canvas');
  const progressEl = document.getElementById('overall-progress');
  const toastEl = document.getElementById('toast');

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedStages]));
    } catch (_) {}
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  function updateSidebar() {
    progressEl.textContent = `${completedStages.size} / ${DATA.stages.length} Stages`;
    navEl.innerHTML = DATA.stages
      .map((st, idx) => {
        const isDone = completedStages.has(st.id);
        const isActive = currentView === st.id;
        return `
          <button class="tree-node ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}" data-stage="${st.id}">
            <span class="node-dot">${isDone ? '✓' : idx}</span>
            <div class="node-meta">
              <div class="node-kicker">${st.kicker}</div>
              <div class="node-title">${st.shortTitle}</div>
            </div>
          </button>
        `;
      })
      .join('');

    navEl.querySelectorAll('[data-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Audio.play('click');
        navigate(btn.dataset.stage);
      });
    });
  }

  function scrollToOutputLab() {
    const out = document.getElementById('active-output-mount');
    if (out) {
      out.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast('✍️ Toys explored! Finish the 3 quick typing prompts below to complete this stage.');
    }
  }

  function markStageComplete(stageId) {
    const wasNew = !completedStages.has(stageId);
    completedStages.add(stageId);
    saveProgress();
    updateSidebar();

    const idx = DATA.stages.findIndex((s) => s.id === stageId);
    if (idx >= 0 && idx < DATA.stages.length - 1) {
      const next = DATA.stages[idx + 1];
      showToast(wasNew ? `🌱 Stage Mastered! Growing into: ${next.shortTitle}` : `Next: ${next.shortTitle}`);
      setTimeout(() => navigate(next.id), 650);
    } else {
      showToast('🎓 Congrats! You mastered the entire Stage 0 → 5 Organic Closed Loop!');
    }
  }

  function renderCover() {
    canvasEl.innerHTML = `
      <section class="hero-card">
        <span class="stage-eyebrow">🌱 Seed → Tension → Growth · Closed-Loop Self-Study Book</span>
        <h2 class="stage-title">Don't Memorize Rules — Grow English in 2-Minute Playable Toys</h2>
        <p class="stage-subtitle">${DATA.meta.seedSummary}</p>

        <div style="display:flex;gap:12px;margin-top:20px;flex-wrap:wrap;">
          <button class="btn-primary" id="cover-start-seed">🌱 Start Stage 0: Core Seed (从核心种子开始)</button>
          <button class="btn-accent" id="cover-start-quiz">⚡ Take 60s Brain Check (先做防翻车体检)</button>
        </div>

        ${
          window.COGNITIVE_LAYER && window.COGNITIVE_LAYER.bottlenecks
            ? `<div class="bottleneck-box">
                <div class="bottleneck-kicker">🧭 Adaptive Cognitive Entry · Jump Directly to Your Real Bottleneck (按认知卡点直达，不必机械从头学)</div>
                <div class="bottleneck-grid">
                  ${window.COGNITIVE_LAYER.bottlenecks
                    .map(
                      (b) => `<button class="bottleneck-btn" data-jump="${b.stageId}">
                        <span class="bottleneck-symptom">${b.symptom}</span>
                        <span class="bottleneck-target">Jump to ${b.targetLabel} →</span>
                      </button>`
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }

        <div class="cover-grid">
          ${DATA.stages
            .map((st, idx) => {
              const done = completedStages.has(st.id);
              return `
                <button class="cover-stage-card" data-jump="${st.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:11px;font-weight:800;color:var(--seed-green);">${st.kicker}</span>
                    <span style="font-size:12px;">${done ? '✅' : `0${idx}`}</span>
                  </div>
                  <div style="font-size:15px;font-weight:800;">${st.shortTitle}</div>
                  <div style="font-size:12px;color:var(--ink-secondary);">${st.toyName}</div>
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="vol-bridge-card">
          <div>
            <div class="vol-bridge-kicker">🎓 Series Companion · C1–C2 &amp; IELTS Academic</div>
            <div class="vol-bridge-title">Continue to Vol. II (C1–C2) or Living IELTS (雅思A类基本功)</div>
            <div class="vol-bridge-desc">Framing, Inversion &amp; Register Control in Vol. II, or pure Academic IELTS input in Living IELTS</div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <a class="btn-vol2-link" href="../Living-English-C12/" target="_blank" rel="noopener noreferrer">Open Vol. II (C1–C2) →</a>
            <a class="btn-vol2-link" href="../Living-IELTS/" target="_blank" rel="noopener noreferrer">🦉 Living IELTS →</a>
          </div>
        </div>
      </section>
    `;

    canvasEl.querySelector('#cover-start-seed').addEventListener('click', () => { Audio.play('click'); navigate('seed'); });
    canvasEl.querySelector('#cover-start-quiz').addEventListener('click', () => { Audio.play('click'); navigate('quiz'); });
    canvasEl.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => { Audio.play('click'); navigate(btn.dataset.jump); });
    });
  }

  function renderStage(stageId) {
    const idx = DATA.stages.findIndex((s) => s.id === stageId);
    const stage = DATA.stages[idx];
    const prevStage = idx > 0 ? DATA.stages[idx - 1] : null;
    const nextStage = idx < DATA.stages.length - 1 ? DATA.stages[idx + 1] : null;

    const cog = window.COGNITIVE_LAYER && window.COGNITIVE_LAYER.stages ? window.COGNITIVE_LAYER.stages[stage.id] : null;

    canvasEl.innerHTML = `
      <section class="hero-card">
        <div class="hero-badges-row">
          <span class="stage-eyebrow">${stage.kicker} · ${stage.levelTag}</span>
          ${cog ? `<span class="cog-nature-pill cog-${cog.nature}">${cog.natureLabel}</span>` : ''}
        </div>
        <h2 class="stage-title">${stage.title}</h2>
        <p class="stage-subtitle">${stage.subtitle}</p>
        ${cog ? `<div class="cog-nature-note"><strong>🧠 Cognitive Guide (认知属性):</strong> ${cog.natureNote}</div>` : ''}
        <div class="tension-box">
          <div class="tension-label">⚡ ${stage.tensionLabel}</div>
          <div class="tension-text">${stage.tensionText}</div>
        </div>
      </section>

      <section class="toy-card" id="active-toy-mount"></section>

      <section class="toy-card" id="active-output-mount"></section>

      ${
        stage.chunks && stage.chunks.length
          ? `<section class="chunks-card">
              <div class="card-kicker" style="color:var(--seed-green);">🔊 Tap to Speak · Stage Key Chunks (本阶高频词块点读)</div>
              <div class="chunks-grid">
                ${stage.chunks
                  .map(
                    (c, i) => `<button class="chunk-btn" data-chunk="${i}">
                      <span class="chunk-en"><span>${c.en}</span><span>🔊</span></span>
                      <span class="chunk-zh">${c.zh}</span>
                    </button>`
                  )
                  .join('')}
              </div>
            </section>`
          : ''
      }

      ${
        cog
          ? `<section class="counterexample-card">
              <div class="ce-header-row">
                <div class="card-kicker" style="margin-bottom:0;">⚠️ Counterexample &amp; Scope · Pause &amp; Compare (反例与成立边界 · 先对比再揭晓)</div>
                <div style="display:flex;gap:6px;">
                  <button class="ce-speak-mini" id="ce-speak-wrong">🔊 Hear ❌</button>
                  <button class="ce-speak-mini" id="ce-speak-right">🔊 Hear ✅</button>
                </div>
              </div>
              <div class="ce-compare">
                <div class="ce-wrong"><span class="ce-tag">❌ Looks Right, Fails (失效反例)</span>${cog.wrongExample}</div>
                <div class="ce-right"><span class="ce-tag">✅ Calibrated (机制校准)</span>${cog.rightExample}</div>
              </div>
              <button class="ce-reveal-btn" id="ce-reveal-toggle">🔍 Pause 3 seconds: spot why ❌ fails, then tap to reveal (先直觉判断差异，点击揭晓失效原因与成立边界)</button>
              <div id="ce-details-box" style="display:none;margin-top:10px;">
                <p class="ce-why"><strong>Why it fails (失效原因):</strong> ${cog.whyFails}</p>
                <div class="ce-scope"><strong>📐 Validity Scope (成立条件):</strong> ${cog.scopeRule}</div>
              </div>
            </section>`
          : ''
      }

      <section class="two-col-cards">
        <div class="insight-card">
          <div class="card-kicker">💡 2-Minute Takeaway (一句话悟透)</div>
          <h3>${stage.insightTitle}</h3>
          <p>${stage.insightBody}</p>
          <div class="module-pills">
            ${stage.modules.map((m) => `<span class="module-pill">${m}</span>`).join('')}
          </div>
        </div>
        <div class="boundary-card">
          <div class="card-kicker">🌿 ${stage.boundaryTitle}</div>
          <h3>Current Loop Complete (当前闭环已完整)</h3>
          <p>${stage.boundaryBody}</p>
        </div>
      </section>

      <nav class="stage-footer-nav">
        ${
          prevStage
            ? `<button class="btn-secondary" id="nav-prev">← Prev: ${prevStage.shortTitle}</button>`
            : `<button class="btn-secondary" id="nav-home">← Cover Map (返回封面)</button>`
        }
        ${
          nextStage
            ? `<button class="btn-primary" id="nav-next">Grow Next: ${nextStage.shortTitle} →</button>`
            : `<div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button class="btn-accent" id="nav-quiz-end">⚡ Take 60s Brain Check (去做体检) →</button>
                <a class="btn-vol2-link" href="../Living-English-C12/" target="_blank" rel="noopener noreferrer">🚀 Continue to Vol. II (C1–C2) →</a>
                <a class="btn-vol2-link" href="../Living-IELTS/" target="_blank" rel="noopener noreferrer">🦉 Living IELTS →</a>
              </div>`
        }
      </nav>
    `;

    const toyMount = canvasEl.querySelector('#active-toy-mount');
    switch (stage.toyType) {
      case 'seed_heart':
        Toys.renderSeedHeartToy(toyMount, stage, scrollToOutputLab);
        break;
      case 'time_console':
        Toys.renderTimeConsoleToy(toyMount, stage, scrollToOutputLab);
        break;
      case 'spatial_box':
        Toys.renderSpatialBoxToy(toyMount, stage, scrollToOutputLab);
        break;
      case 'heartbeat_bridge':
        Toys.renderHeartbeatBridgeToy(toyMount, stage, scrollToOutputLab);
        break;
      case 'compressor_spotlight':
        Toys.renderCompressorSpotlightToy(toyMount, stage, scrollToOutputLab);
        break;
      case 'tone_perfect':
        Toys.renderTonePerfectToy(toyMount, stage, scrollToOutputLab);
        break;
    }

    const outputMount = canvasEl.querySelector('#active-output-mount');
    if (outputMount && Toys.renderOutputLab) {
      Toys.renderOutputLab(outputMount, stage, markStageComplete);
    }

    canvasEl.querySelectorAll('[data-chunk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chunk = stage.chunks[Number(btn.dataset.chunk)];
        if (chunk) {
          Audio.play('click');
          Audio.speak(chunk.en);
        }
      });
    });

    const ceToggle = canvasEl.querySelector('#ce-reveal-toggle');
    const ceDetails = canvasEl.querySelector('#ce-details-box');
    if (ceToggle && ceDetails) {
      ceToggle.addEventListener('click', () => {
        const open = ceDetails.style.display === 'none';
        ceDetails.style.display = open ? 'block' : 'none';
        ceToggle.textContent = open
          ? '🙈 Hide Calibration Note (收起解析)'
          : '🔍 Pause 3 seconds: spot why ❌ fails, then tap to reveal (先直觉判断差异，点击揭晓失效原因与成立边界)';
        Audio.play('click');
      });
    }
    const ceSpkW = canvasEl.querySelector('#ce-speak-wrong');
    if (ceSpkW && cog) ceSpkW.addEventListener('click', () => Audio.speak(cog.wrongExample));
    const ceSpkR = canvasEl.querySelector('#ce-speak-right');
    if (ceSpkR && cog) ceSpkR.addEventListener('click', () => Audio.speak(cog.rightExample));

    const prevBtn = canvasEl.querySelector('#nav-prev');
    if (prevBtn) prevBtn.addEventListener('click', () => navigate(prevStage.id));
    const homeBtn = canvasEl.querySelector('#nav-home');
    if (homeBtn) homeBtn.addEventListener('click', () => navigate('cover'));
    const nextBtn = canvasEl.querySelector('#nav-next');
    if (nextBtn) nextBtn.addEventListener('click', () => navigate(nextStage.id));
    const quizEndBtn = canvasEl.querySelector('#nav-quiz-end');
    if (quizEndBtn) quizEndBtn.addEventListener('click', () => navigate('quiz'));
  }

  function isValidView(target) {
    return target === 'cover' || target === 'quiz' || DATA.stages.some((s) => s.id === target);
  }

  function navigate(target, opts) {
    const safeTarget = isValidView(target) ? target : 'cover';
    if (Audio && typeof Audio.stop === 'function') {
      Audio.stop();
    }
    if (typeof cleanupCurrentView === 'function') {
      cleanupCurrentView();
      cleanupCurrentView = null;
    }
    currentView = safeTarget;
    if (!opts || !opts.fromHash) {
      const nextHash = `#${safeTarget}`;
      if (window.location.hash !== nextHash) {
        try {
          window.history.replaceState(null, '', nextHash);
        } catch (_) {
          window.location.hash = nextHash;
        }
      }
    }
    updateSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (safeTarget === 'cover') {
      renderCover();
    } else if (safeTarget === 'quiz') {
      cleanupCurrentView = Toys.renderDiagnosticQuiz(canvasEl, DATA.quiz, (stageId) => {
        navigate(stageId);
      });
    } else {
      renderStage(safeTarget);
    }
  }

  function syncSpeedButton() {
    const btn = document.getElementById('btn-speed-toggle');
    const icon = document.getElementById('speed-icon');
    const label = document.getElementById('speed-label');
    if (!btn || !Audio || typeof Audio.isSlow !== 'function') return;
    const slow = Audio.isSlow();
    btn.classList.toggle('active-slow', slow);
    if (icon) icon.textContent = slow ? '🐢' : '🎙️';
    if (label) label.textContent = slow ? '0.75×' : '1.0×';
  }

  document.getElementById('brand-home').addEventListener('click', () => {
    Audio.play('click');
    navigate('cover');
  });

  document.getElementById('btn-open-quiz').addEventListener('click', () => {
    Audio.play('click');
    navigate('quiz');
  });

  document.getElementById('sidebar-quiz-btn').addEventListener('click', () => {
    Audio.play('click');
    navigate('quiz');
  });

  const speedBtn = document.getElementById('btn-speed-toggle');
  if (speedBtn) {
    speedBtn.addEventListener('click', () => {
      if (!Audio || typeof Audio.toggleSlow !== 'function') return;
      const slow = Audio.toggleSlow();
      syncSpeedButton();
      showToast(slow ? '🐢 Slow Speech 0.75× (慢速跟读已开启)' : '🎙️ Normal Speech 1.0× (常速朗读已恢复)');
    });
  }

  document.getElementById('btn-sound-toggle').addEventListener('click', () => {
    const enabled = Audio.toggle();
    document.getElementById('sound-icon').textContent = enabled ? '🔊' : '🔇';
    const label = document.querySelector('#btn-sound-toggle .hide-sm');
    if (label) label.textContent = enabled ? 'Sound On (音效开)' : 'Muted (已静音)';
    showToast(enabled ? 'Sound & Speech On (音效与朗读已开启)' : 'Muted (已静音)');
  });

  const resetBtn = document.getElementById('btn-reset-progress');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (!window.confirm('Reset all stage progress and typed answers? (确定清空所有关卡进度和手打记录吗？)')) {
        return;
      }
      completedStages = new Set();
      try {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem('living_english_outputs_v1');
      } catch (_) {}
      Audio.play('click');
      updateSidebar();
      navigate(currentView, { fromHash: true });
      showToast('↺ Progress reset (学习进度已重置)');
    });
  }

  window.addEventListener('hashchange', () => {
    const hashTarget = window.location.hash.replace(/^#/, '');
    if (isValidView(hashTarget) && hashTarget !== currentView) {
      navigate(hashTarget, { fromHash: true });
    }
  });

  syncSpeedButton();
  updateSidebar();
  const initialHash = window.location.hash.replace(/^#/, '');
  navigate(isValidView(initialHash) ? initialHash : 'cover', { fromHash: !initialHash });
})();
