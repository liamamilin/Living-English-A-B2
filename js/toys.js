/* ==========================================================================
   Living English (活体英语) — Full Integrated Interactive Toy Engines
   Includes all 0→5 toys + Article Radar + Pronoun Swap + Irregular Families +
   There Be + Syllable Scale + Phrasal Verb Reactor + Parallel Universe +
   Fixed English-aware Canvas Poster word-wrapping
   ========================================================================== */

window.BookToys = (function () {
  const Audio = window.BookAudio;

  function ecgSvg(state) {
    if (state === 'alive') {
      return `<svg class="ecg-wave" viewBox="0 0 400 44" preserveAspectRatio="none">
        <polyline fill="none" stroke="#34d399" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"
          points="0,24 55,24 70,24 80,6 90,38 100,16 112,24 180,24 195,24 205,6 215,38 225,16 237,24 310,24 325,24 335,6 345,38 355,16 367,24 400,24"/>
      </svg>`;
    }
    if (state === 'alarm') {
      return `<svg class="ecg-wave" viewBox="0 0 400 44" preserveAspectRatio="none">
        <polyline fill="none" stroke="#f87171" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"
          points="0,22 20,6 32,40 48,4 64,42 82,8 96,38 118,5 136,41 156,7 176,39 196,4 216,42 240,8 260,39 285,5 305,40 330,6 355,41 380,9 400,22"/>
      </svg>`;
    }
    return `<svg class="ecg-wave" viewBox="0 0 400 44" preserveAspectRatio="none">
      <line x1="0" y1="24" x2="400" y2="24" stroke="#6b7280" stroke-width="2" stroke-dasharray="6 6"/>
    </svg>`;
  }

  /* ------------------------------------------------------------------------
     STAGE 0: Heartbeat · Article Radar · Pronoun Swapper
     ------------------------------------------------------------------------ */
  function renderSeedHeartToy(container, stage, onComplete) {
    let tab = 'heart'; // heart | article | pronoun
    let levelIdx = 0;
    let placed = [];
    let artIdx = 0;
    let artPick = null;
    let proIdx = 0;
    let proSwapped = false;

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'heart' ? 'active' : ''}" data-tab="heart">💓 1. Heartbeat (动词心脏)</button>
          <button class="toy-tab-btn ${tab === 'article' ? 'active' : ''}" data-tab="article">📡 2. Article Radar (冠词 a/the)</button>
          <button class="toy-tab-btn ${tab === 'pronoun' ? 'active' : ''}" data-tab="pronoun">🔄 3. Pronoun Swap (代词互换)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'heart') {
        const lv = stage.levels[levelIdx];
        const verbCount = placed.filter((c) => c.role === 'verb').length;
        const currentTexts = placed.map((c) => c.text);
        const isSolved = lv.validSequences.some(
          (seq) => seq.length === currentTexts.length && seq.every((w, i) => w === currentTexts[i])
        );

        let monitorState = 'idle';
        let badgeText = 'ECG: Waiting for a Verb Heart (等待动词心脏)…';
        if (verbCount >= 2) {
          monitorState = 'alarm';
          badgeText = '⚠️ ALARM: 2 Verb Hearts — Double-Core Overload (双核过载)!';
        } else if (isSolved) {
          monitorState = 'alive';
          badgeText = '💚 STEADY PULSE: 1 Verb Heart Beating Cleanly!';
        } else if (verbCount === 1) {
          monitorState = 'alive';
          badgeText = '💛 1 Heart Active — Complete the Actor & Object order';
        }

        bodyHtml = `
          <div class="toy-prompt">
            <span>Level ${levelIdx + 1}/${stage.levels.length}: ${lv.mission}</span>
            <span class="toy-hint">Tap chips to add/remove</span>
          </div>
          <div class="ecg-monitor ${monitorState}">
            <div class="ecg-status-bar">
              <span class="ecg-badge">${badgeText}</span>
              <span>Hearts: ${verbCount} / 1</span>
            </div>
            ${ecgSvg(monitorState)}
          </div>
          <div class="vessel-slots">
            ${
              placed.length === 0
                ? '<span class="vessel-placeholder">Tap word chips below to feed the sentence vessel…</span>'
                : placed
                    .map(
                      (c, idx) => `<button class="word-chip ${
                        c.role === 'verb' ? (verbCount >= 2 ? 'type-verb-alarm' : 'type-verb') : ''
                      }" data-remove="${idx}">${c.text} <span class="chip-tag">${c.label}</span></button>`
                    )
                    .join('')
            }
          </div>
          <div class="chip-bank">
            ${lv.chips
              .map((c, idx) => {
                const isUsed = placed.some((p) => p._idx === idx);
                return `<button class="word-chip ${c.role === 'verb' ? 'type-verb' : ''} ${
                  isUsed ? 'used' : ''
                }" data-add="${idx}">${c.text} <span class="chip-tag">${c.label}</span></button>`;
              })
              .join('')}
          </div>
          <div class="toy-feedback ${verbCount >= 2 ? 'show error' : isSolved ? 'show success' : ''}">
            ${
              verbCount >= 2
                ? '💥 <strong>Double-Heart Crash!</strong> Tap out the extra verb heart.'
                : isSolved
                ? `🎉 <strong>${lv.targetSentence}</strong> — ${lv.ahaText}`
                : ''
            }
          </div>
          <div class="toy-controls">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn-secondary" id="seed-reset">Reset</button>
              ${isSolved ? '<button class="btn-ghost" id="seed-speak">🔊 Listen</button>' : ''}
            </div>
            ${
              isSolved
                ? levelIdx < stage.levels.length - 1
                  ? '<button class="btn-primary" id="seed-next">Next Level →</button>'
                  : '<button class="btn-primary" id="seed-go-art">Try Article Radar (去玩冠词雷达) →</button>'
                : '<span class="toy-hint">Leave the trap verb unused!</span>'
            }
          </div>
        `;
      } else if (tab === 'article') {
        const lv = stage.articleLevels[artIdx];
        const isCorrect = artPick === lv.answer;
        bodyHtml = `
          <div class="toy-prompt">
            <span>Article Radar ${artIdx + 1}/${stage.articleLevels.length}: Choose the right noun tag (a / the / ∅)</span>
          </div>
          <div class="theater-stage">
            <div class="theater-scene-emoji">${lv.scene}</div>
            <div class="theater-caption">${lv.context}</div>
            <div class="live-sentence-display" style="font-size:20px;">
              ${isCorrect ? lv.fullSentence : lv.context.split('"')[1] || lv.context}
            </div>
          </div>
          <div class="chip-bank" style="justify-content:center;">
            ${lv.options
              .map(
                (opt) => `<button class="word-chip ${
                  artPick === opt ? (isCorrect ? 'type-capsule' : 'type-verb-alarm') : 'type-tool'
                }" data-art="${opt}">${opt}</button>`
              )
              .join('')}
          </div>
          <div class="toy-feedback ${artPick ? (isCorrect ? 'show success' : 'show error') : ''}">
            ${
              artPick
                ? isCorrect
                  ? `📡 <strong>Radar Locked!</strong> ${lv.explain}`
                  : `❌ Not quite — check if this noun is brand-new (a), already locked/unique (the), or uncountable (∅)!`
                : ''
            }
          </div>
          <div class="toy-controls">
            ${isCorrect ? '<button class="btn-ghost" id="art-speak">🔊 Listen</button>' : '<span></span>'}
            ${
              isCorrect
                ? artIdx < stage.articleLevels.length - 1
                  ? '<button class="btn-primary" id="art-next">Next Radar →</button>'
                  : '<button class="btn-primary" id="art-go-pro">Try Pronoun Swap (去玩代词互换) →</button>'
                : '<span class="toy-hint">Tap a / the / ∅ above</span>'
            }
          </div>
        `;
      } else {
        const pair = stage.pronounPairs[proIdx];
        const actor = proSwapped ? pair.right : pair.left;
        const receiver = proSwapped ? pair.left : pair.right;
        const verbWord =
          pair.verb === 'helps' && (actor.subj === 'I' || actor.subj === 'They' || actor.subj === 'We')
            ? 'help'
            : pair.verb === 'trusts' && (actor.subj === 'I' || actor.subj === 'They' || actor.subj === 'We')
            ? 'trust'
            : pair.verb;
        const sentence = `${actor.subj} ${verbWord} ${receiver.obj}.`;

        bodyHtml = `
          <div class="toy-prompt">
            <span>Watch pronouns change clothes when crossing the Verb Heart (越过动词心脏自动换装)!</span>
            <button class="btn-secondary" id="pro-switch-pair" style="padding:6px 12px;font-size:12px;">Next Pair (${proIdx + 1}/${stage.pronounPairs.length})</button>
          </div>
          <div class="theater-stage">
            <div style="font-size:36px;margin-bottom:8px;">${actor.emoji} ➡️ ❤️ ➡️ ${receiver.emoji}</div>
            <div class="live-sentence-display" style="font-size:23px;">
              <span class="hl-aux">${actor.subj}</span>
              <span class="hl-verb">${verbWord}</span>
              <span class="word-chip type-capsule" style="padding:2px 10px;">${receiver.obj}</span>
            </div>
            <div style="margin-top:10px;font-size:13px;color:var(--ink-secondary);">${pair.note}</div>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
            <button class="btn-accent" id="pro-swap-btn">🔄 Swap Actor & Receiver (互换主宾角色)</button>
            <button class="btn-ghost" id="pro-speak">🔊 Listen</button>
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Left = Subject (I/he/she/we/they) · Right = Object (me/him/her/us/them)</span>
            <button class="btn-primary" id="seed-finish">✍️ Go to 1-Min Output Challenge (去完成本阶手打产出) ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'heart') {
        const lv = stage.levels[levelIdx];
        container.querySelectorAll('[data-add]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.add);
            const chip = lv.chips[idx];
            placed.push({ ...chip, _idx: idx });
            const newVerbs = placed.filter((c) => c.role === 'verb').length;
            const seq = placed.map((c) => c.text);
            const solved = lv.validSequences.some((s) => s.length === seq.length && s.every((w, i) => w === seq[i]));
            if (newVerbs >= 2) Audio.play('alarm');
            else if (solved) { Audio.play('success'); Audio.speak(lv.targetSentence); }
            else Audio.play(chip.role === 'verb' ? 'heartbeat' : 'click');
            render();
          });
        });
        container.querySelectorAll('[data-remove]').forEach((btn) =>
          btn.addEventListener('click', () => { placed.splice(Number(btn.dataset.remove), 1); Audio.play('click'); render(); })
        );
        const rst = container.querySelector('#seed-reset');
        if (rst) rst.addEventListener('click', () => { placed = []; Audio.play('click'); render(); });
        const spk = container.querySelector('#seed-speak');
        if (spk) spk.addEventListener('click', () => Audio.speak(lv.targetSentence));
        const nxt = container.querySelector('#seed-next');
        if (nxt) nxt.addEventListener('click', () => { levelIdx += 1; placed = []; Audio.play('click'); render(); });
        const goArt = container.querySelector('#seed-go-art');
        if (goArt) goArt.addEventListener('click', () => { tab = 'article'; Audio.play('click'); render(); });
      } else if (tab === 'article') {
        const lv = stage.articleLevels[artIdx];
        container.querySelectorAll('[data-art]').forEach((btn) => {
          btn.addEventListener('click', () => {
            artPick = btn.dataset.art;
            if (artPick === lv.answer) { Audio.play('success'); Audio.speak(lv.fullSentence); }
            else Audio.play('alarm');
            render();
          });
        });
        const spk = container.querySelector('#art-speak');
        if (spk) spk.addEventListener('click', () => Audio.speak(lv.fullSentence));
        const nxt = container.querySelector('#art-next');
        if (nxt) nxt.addEventListener('click', () => { artIdx += 1; artPick = null; Audio.play('click'); render(); });
        const goPro = container.querySelector('#art-go-pro');
        if (goPro) goPro.addEventListener('click', () => { tab = 'pronoun'; Audio.play('click'); render(); });
      } else {
        const pair = stage.pronounPairs[proIdx];
        const actor = proSwapped ? pair.right : pair.left;
        const receiver = proSwapped ? pair.left : pair.right;
        const verbWord =
          pair.verb === 'helps' && (actor.subj === 'I' || actor.subj === 'They' || actor.subj === 'We')
            ? 'help'
            : pair.verb === 'trusts' && (actor.subj === 'I' || actor.subj === 'They' || actor.subj === 'We')
            ? 'trust'
            : pair.verb;
        const sentence = `${actor.subj} ${verbWord} ${receiver.obj}.`;

        const swapBtn = container.querySelector('#pro-swap-btn');
        if (swapBtn) {
          swapBtn.addEventListener('click', () => {
            proSwapped = !proSwapped;
            Audio.play('click');
            const newActor = proSwapped ? pair.right : pair.left;
            const newRec = proSwapped ? pair.left : pair.right;
            const newV =
              pair.verb === 'helps' && (newActor.subj === 'I' || newActor.subj === 'They' || newActor.subj === 'We')
                ? 'help'
                : pair.verb === 'trusts' && (newActor.subj === 'I' || newActor.subj === 'They' || newActor.subj === 'We')
                ? 'trust'
                : pair.verb;
            Audio.speak(`${newActor.subj} ${newV} ${newRec.obj}.`);
            render();
          });
        }
        const swPair = container.querySelector('#pro-switch-pair');
        if (swPair) swPair.addEventListener('click', () => { proIdx = (proIdx + 1) % stage.pronounPairs.length; proSwapped = false; Audio.play('click'); render(); });
        const spk = container.querySelector('#pro-speak');
        if (spk) spk.addEventListener('click', () => Audio.speak(sentence));
        const fin = container.querySelector('#seed-finish');
        if (fin) fin.addEventListener('click', () => { Audio.play('fanfare'); onComplete(stage.id); });
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 1: Time Console & Irregular Sound Families
     ------------------------------------------------------------------------ */
  function renderTimeConsoleToy(container, stage, onComplete) {
    let tab = 'console'; // console | irregular
    let scenarioIdx = 0;
    let state = { time: 'present', aspect: 'fact', polarity: 'pos' };
    let missionIdx = 0;
    let completedMissions = new Set();
    let famIdx = 0;
    let irrNeg = false;

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'console' ? 'active' : ''}" data-tab="console">🎛️ 1. Time Console (时空推杆)</button>
          <button class="toy-tab-btn ${tab === 'irregular' ? 'active' : ''}" data-tab="irregular">🎵 2. Irregular Families (不规则语音家族)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'console') {
        const scenario = stage.scenarios[scenarioIdx];
        const current = scenario.matrix[state.time][state.aspect][state.polarity];
        const mission = stage.missions[missionIdx];
        const hitMission =
          mission &&
          state.time === mission.target.time &&
          state.aspect === mission.target.aspect &&
          state.polarity === mission.target.polarity;

        if (hitMission && !completedMissions.has(missionIdx)) {
          completedMissions.add(missionIdx);
          Audio.play('success');
          Audio.speak(current.speak);
        }

        bodyHtml = `
          <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;align-items:center;">
            <span style="font-size:12px;font-weight:800;color:var(--ink-secondary);">Scene:</span>
            ${stage.scenarios
              .map((sc, i) => `<button class="seg-btn ${i === scenarioIdx ? 'active' : ''}" style="flex:0 0 auto;padding:6px 12px;" data-sc="${i}">${sc.name}</button>`)
              .join('')}
          </div>

          ${
            mission
              ? `<div class="mission-bar">
                  <div>
                    <strong>🎯 ${mission.text}</strong>
                    ${hitMission ? `<div style="margin-top:4px;color:#065f46;font-size:13px;">✅ ${mission.aha}</div>` : ''}
                  </div>
                  ${
                    hitMission && missionIdx < stage.missions.length - 1
                      ? '<button class="btn-primary" id="t-next-mission">Next Mission →</button>'
                      : ''
                  }
                </div>`
              : ''
          }

          <div class="theater-stage">
            <div class="theater-scene-emoji">${current.emoji}</div>
            <div class="theater-caption">${current.caption}</div>
            <div class="live-sentence-display">
              ${current.parts
                .map((p) => {
                  if (p.hl === 'aux') return `<span class="hl-aux">${p.t}</span>`;
                  if (p.hl === 'verb') return `<span class="hl-verb">${p.t}</span>`;
                  return `<span>${p.t}</span>`;
                })
                .join(' ')}
            </div>
          </div>

          <div class="console-grid">
            <div class="console-panel">
              <div class="console-panel-label">1. Time Axis (时间轴)</div>
              <div class="seg-group">
                ${[['past', '⏪ Past'], ['present', '⏺ Present'], ['future', '⏩ Future']]
                  .map(([k, l]) => `<button class="seg-btn ${state.time === k ? 'active' : ''}" data-time="${k}">${l}</button>`)
                  .join('')}
              </div>
            </div>
            <div class="console-panel">
              <div class="console-panel-label">2. Camera Lens (视角)</div>
              <div class="seg-group">
                ${[['fact', '📷 Fact'], ['prog', '🎥 In Progress']]
                  .map(([k, l]) => `<button class="seg-btn ${state.aspect === k ? 'active' : ''}" data-aspect="${k}">${l}</button>`)
                  .join('')}
              </div>
            </div>
            <div class="console-panel">
              <div class="console-panel-label">3. Polarity (极性)</div>
              <div class="seg-group">
                ${[['pos', '✅ Yes'], ['neg', '🚫 Not'], ['q', '❓ Ask']]
                  .map(([k, l]) => `<button class="seg-btn ${state.polarity === k ? 'active' : ''}" data-pol="${k}">${l}</button>`)
                  .join('')}
              </div>
            </div>
          </div>

          <div class="toy-controls">
            <button class="btn-ghost" id="t-speak">🔊 Speak</button>
            <button class="btn-primary" id="t-go-irr">Explore Irregular Families (不规则家族) →</button>
          </div>
        `;
      } else {
        const fam = stage.irregularFamilies[famIdx];
        bodyHtml = `
          <div class="toy-prompt">
            <span>Stop memorizing A–Z tables — learn Top Irregular Verbs by Sound Family (按声音家族记忆)!</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
            ${stage.irregularFamilies
              .map((f, i) => `<button class="seg-btn ${i === famIdx ? 'active' : ''}" style="flex:0 0 auto;font-size:12px;padding:7px 11px;" data-fam="${i}">${f.name}</button>`)
              .join('')}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
            <span style="font-family:var(--font-mono);font-size:13px;font-weight:800;color:var(--insight-indigo);">${fam.pattern}</span>
            <button class="btn-accent" id="irr-toggle-neg" style="padding:7px 12px;font-size:12px;">
              ${irrNeg ? '✅ Switch back to Past Affirmative (切回过去肯定)' : '🛡️ Toggle didn\'t Shield (看看 didn\'t 怎么还原原形!)'}
            </button>
          </div>
          <div class="chunks-grid">
            ${fam.verbs
              .map(
                (v, i) => `<button class="chunk-btn" data-irr-speak="${i}">
                  <span class="chunk-en">
                    <span>${v.base} → <strong style="color:var(--warm-amber);">${v.past}</strong></span>
                    <span>🔊</span>
                  </span>
                  <span class="chunk-zh" style="font-size:13px;font-weight:700;color:var(--ink-primary);">
                    ${irrNeg ? v.exNeg : v.exPast}
                  </span>
                </button>`
              )
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Tap any card to hear the rhyme!</span>
            <button class="btn-primary" id="t-finish">✍️ Go to 1-Min Output Challenge (去完成本阶手打产出) ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'console') {
        const current = stage.scenarios[scenarioIdx].matrix[state.time][state.aspect][state.polarity];
        container.querySelectorAll('[data-sc]').forEach((b) => b.addEventListener('click', () => { scenarioIdx = Number(b.dataset.sc); Audio.play('click'); render(); }));
        container.querySelectorAll('[data-time]').forEach((b) => b.addEventListener('click', () => { state.time = b.dataset.time; Audio.play('click'); render(); }));
        container.querySelectorAll('[data-aspect]').forEach((b) => b.addEventListener('click', () => { state.aspect = b.dataset.aspect; Audio.play('click'); render(); }));
        container.querySelectorAll('[data-pol]').forEach((b) => b.addEventListener('click', () => { state.polarity = b.dataset.pol; Audio.play('click'); render(); }));
        const spk = container.querySelector('#t-speak');
        if (spk) spk.addEventListener('click', () => Audio.speak(current.speak));
        const nxtM = container.querySelector('#t-next-mission');
        if (nxtM) nxtM.addEventListener('click', () => { missionIdx += 1; Audio.play('click'); render(); });
        const goIrr = container.querySelector('#t-go-irr');
        if (goIrr) goIrr.addEventListener('click', () => { tab = 'irregular'; Audio.play('click'); render(); });
      } else {
        const fam = stage.irregularFamilies[famIdx];
        container.querySelectorAll('[data-fam]').forEach((b) => b.addEventListener('click', () => { famIdx = Number(b.dataset.fam); Audio.play('click'); render(); }));
        const tog = container.querySelector('#irr-toggle-neg');
        if (tog) tog.addEventListener('click', () => { irrNeg = !irrNeg; Audio.play('click'); render(); });
        container.querySelectorAll('[data-irr-speak]').forEach((b) => {
          b.addEventListener('click', () => {
            const v = fam.verbs[Number(b.dataset.irrSpeak)];
            Audio.speak(irrNeg ? v.exNeg : v.exPast);
          });
        });
        const fin = container.querySelector('#t-finish');
        if (fin) fin.addEventListener('click', () => { Audio.play('fanfare'); onComplete(stage.id); });
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 2: 3D Box & There Be · Syllable Balance Scale · Word Order
     ------------------------------------------------------------------------ */
  function renderSpatialBoxToy(container, stage, onComplete) {
    let tab = 'space'; // space | scale | order
    let activePrep = stage.prepositions[0];
    let thereCount = 1; // 1, 2, 3 apples for There is / There are
    let scaleIdx = 0;
    let scaleDegree = 'comp'; // base | comp | sup
    let chIdx = 0;
    let picked = [];

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'space' ? 'active' : ''}" data-tab="space">📦 1. 3D Box & There Be (空间与存在)</button>
          <button class="toy-tab-btn ${tab === 'scale' ? 'active' : ''}" data-tab="scale">⚖️ 2. Syllable Scale (音节天平 -er/more)</button>
          <button class="toy-tab-btn ${tab === 'order' ? 'active' : ''}" data-tab="order">🧩 3. Word Order (短前长后)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'space') {
        const thereSentence =
          thereCount === 1
            ? 'There is 1 apple on the box.'
            : `There are ${thereCount} apples on the box.`;

        bodyHtml = `
          <div class="toy-prompt">
            <span>Tap Prepositions to move the item in 3D space (点介词看空间几何)</span>
            <button class="btn-ghost" id="s2-speak">🔊 Listen</button>
          </div>
          <div class="spatial-playground">
            <div class="spatial-svg-box">
              <svg width="280" height="210" viewBox="0 0 280 210">
                <ellipse cx="140" cy="176" rx="76" ry="12" fill="rgba(26,25,24,0.1)" />
                ${activePrep.id === 'behind' ? `<text x="${activePrep.x}" y="${activePrep.y}" font-size="34" text-anchor="middle" dominant-baseline="middle">${activePrep.item}</text>` : ''}
                <polygon points="90,94 190,94 206,78 106,78" fill="#dfd5c5" stroke="#8a7f70" stroke-width="2"/>
                <rect x="90" y="94" width="100" height="72" fill="#efe9df" stroke="#8a7f70" stroke-width="2" rx="4"/>
                ${activePrep.id !== 'behind' ? `<text x="${activePrep.x}" y="${activePrep.y}" font-size="34" text-anchor="middle" dominant-baseline="middle">${activePrep.item}</text>` : ''}
                ${activePrep.id === 'in' ? '<rect x="90" y="114" width="100" height="52" fill="rgba(214, 198, 175, 0.58)" stroke="#8a7f70" stroke-width="2" rx="2"/>' : ''}
              </svg>
              <div style="font-size:17px;font-weight:800;margin-top:6px;">${activePrep.sentence}</div>
              <div style="font-size:13px;color:#57534e;">${activePrep.zh}</div>
            </div>
            <div>
              <div class="chip-bank" style="margin-bottom:12px;">
                ${stage.prepositions
                  .map((p) => `<button class="word-chip ${p.id === activePrep.id ? 'type-capsule' : ''}" style="font-size:13px;padding:7px 10px;" data-prep="${p.id}">${p.label}</button>`)
                  .join('')}
              </div>
              <div class="toy-feedback show info" style="margin-top:0;">💡 ${activePrep.note}</div>
            </div>
          </div>

          <div style="border-top:1px solid var(--border-soft);padding-top:16px;">
            <div class="toy-prompt" style="margin-bottom:10px;">
              <span>🍎 There Be Presence Counter (存在声明器 — 别再说 "The box has apples"!)</span>
            </div>
            <div class="theater-stage" style="padding:16px;margin-bottom:0;">
              <div style="font-size:32px;margin-bottom:6px;">${'🍎'.repeat(thereCount)}</div>
              <div class="live-sentence-display" style="font-size:20px;margin-bottom:10px;">
                <span class="hl-aux">${thereCount === 1 ? 'There is' : 'There are'}</span>
                <span>${thereCount === 1 ? 'an apple' : `${thereCount} apples`} on the box.</span>
              </div>
              <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">
                <button class="btn-secondary" id="there-minus" ${thereCount <= 1 ? 'disabled style="opacity:0.4;"' : ''}>➖ Remove Apple</button>
                <button class="btn-primary" id="there-plus" ${thereCount >= 4 ? 'disabled style="opacity:0.4;"' : ''}>➕ Add Apple (看 is → are 变化)</button>
                <button class="btn-ghost" id="there-speak">🔊 Listen</button>
              </div>
            </div>
          </div>
          <div class="toy-controls">
            <span class="toy-hint">There is (1 item) ↔ There are (2+ items)</span>
            <button class="btn-primary" id="s2-go-scale">Try Syllable Balance Scale (音节天平) →</button>
          </div>
        `;
      } else if (tab === 'scale') {
        const item = stage.scaleItems[scaleIdx];
        const liveText =
          scaleDegree === 'base'
            ? item.word
            : scaleDegree === 'comp'
            ? item.sentComp
            : item.sentSup;

        bodyHtml = `
          <div class="toy-prompt">
            <span>Compare short vs long adjectives on the Syllable Scale (短词加尾巴 -er，长词用杠杆 more)!</span>
          </div>
          <div class="chip-bank">
            ${stage.scaleItems
              .map(
                (it, i) => `<button class="word-chip ${i === scaleIdx ? 'type-capsule' : ''}" data-scale-item="${i}">
                  ${it.word} <span class="chip-tag">${it.syllables} 音节</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="scale-stage">
            <div style="font-size:34px;margin-bottom:6px;">${item.emojiA} &nbsp;⚖️&nbsp; ${item.emojiB}</div>
            <div style="font-size:12px;font-weight:800;color:${item.isLong ? 'var(--tension-red)' : 'var(--seed-green)'};margin-bottom:8px;">
              ${item.isLong ? '🚨 LONG WORD (3+ syllables) — Tail jammed! Using more / most lever' : '✅ SHORT WORD (1 syllable) — Growing -er / -est tail smoothly'}
            </div>
            <div class="live-sentence-display" style="font-size:20px;margin-bottom:10px;">
              ${liveText}
            </div>
            <div style="font-size:13px;color:var(--ink-secondary);">${item.note}</div>
          </div>
          <div class="seg-group" style="margin-bottom:14px;">
            <button class="seg-btn ${scaleDegree === 'base' ? 'active' : ''}" data-deg="base">Base: ${item.word}</button>
            <button class="seg-btn ${scaleDegree === 'comp' ? 'active' : ''}" data-deg="comp">Compare: ${item.comp}</button>
            <button class="seg-btn ${scaleDegree === 'sup' ? 'active' : ''}" data-deg="sup">Top #1: ${item.sup}</button>
          </div>
          <div class="toy-controls">
            <button class="btn-ghost" id="scale-speak">🔊 Listen</button>
            <button class="btn-primary" id="s2-go-order">Try Word Order (短前长后挑战) →</button>
          </div>
        `;
      } else {
        const ch = stage.orderChallenges[chIdx];
        const isOrderSolved = picked.length === ch.target.length && picked.every((w, i) => w === ch.target[i]);
        bodyHtml = `
          <div class="toy-prompt"><span>${ch.prompt}</span></div>
          <div class="vessel-slots">
            ${
              picked.length === 0
                ? '<span class="vessel-placeholder">Tap chunks in natural English order (短前长后)…</span>'
                : picked.map((w, i) => `<button class="word-chip type-capsule" data-unpick="${i}">${w}</button>`).join('')
            }
          </div>
          <div class="chip-bank">
            ${ch.shuffled
              .map((w) => `<button class="word-chip ${picked.includes(w) ? 'used' : ''}" data-pick="${w}">${w}</button>`)
              .join('')}
          </div>
          <div class="toy-feedback ${isOrderSolved ? 'show success' : picked.length === ch.target.length ? 'show error' : ''}">
            ${
              isOrderSolved
                ? `🎉 <strong>${ch.target.join(' ')}</strong> — ${ch.aha}`
                : picked.length === ch.target.length
                ? 'Almost! Short words upfront, long phrases at the end (短前长后).'
                : ''
            }
          </div>
          <div class="toy-controls">
            <button class="btn-secondary" id="s2-reset">Reset</button>
            ${
              isOrderSolved && chIdx < stage.orderChallenges.length - 1
                ? '<button class="btn-primary" id="s2-next-ch">Next Challenge →</button>'
                : isOrderSolved
                ? '<button class="btn-primary" id="s2-finish">✍️ Go to 1-Min Output Challenge (去完成本阶手打产出) ↓</button>'
                : '<span class="toy-hint">Clear the word-order challenge to complete Stage 2</span>'
            }
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'space') {
        container.querySelectorAll('[data-prep]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const found = stage.prepositions.find((p) => p.id === btn.dataset.prep);
            if (found) { activePrep = found; Audio.play('click'); Audio.speak(found.sentence); render(); }
          });
        });
        const spk = container.querySelector('#s2-speak');
        if (spk) spk.addEventListener('click', () => Audio.speak(activePrep.sentence));
        const plus = container.querySelector('#there-plus');
        if (plus) plus.addEventListener('click', () => { thereCount = Math.min(4, thereCount + 1); Audio.play('click'); Audio.speak(`There are ${thereCount} apples on the box.`); render(); });
        const minus = container.querySelector('#there-minus');
        if (minus) minus.addEventListener('click', () => { thereCount = Math.max(1, thereCount - 1); Audio.play('click'); Audio.speak(thereCount === 1 ? 'There is an apple on the box.' : `There are ${thereCount} apples on the box.`); render(); });
        const tspk = container.querySelector('#there-speak');
        if (tspk) tspk.addEventListener('click', () => Audio.speak(thereCount === 1 ? 'There is an apple on the box.' : `There are ${thereCount} apples on the box.`));
        const goS = container.querySelector('#s2-go-scale');
        if (goS) goS.addEventListener('click', () => { tab = 'scale'; Audio.play('click'); render(); });
      } else if (tab === 'scale') {
        const item = stage.scaleItems[scaleIdx];
        container.querySelectorAll('[data-scale-item]').forEach((b) =>
          b.addEventListener('click', () => { scaleIdx = Number(b.dataset.scaleItem); Audio.play('click'); render(); })
        );
        container.querySelectorAll('[data-deg]').forEach((b) =>
          b.addEventListener('click', () => {
            scaleDegree = b.dataset.deg;
            Audio.play('click');
            Audio.speak(scaleDegree === 'base' ? item.word : scaleDegree === 'comp' ? item.sentComp : item.sentSup);
            render();
          })
        );
        const spk = container.querySelector('#scale-speak');
        if (spk) spk.addEventListener('click', () => Audio.speak(scaleDegree === 'base' ? item.word : scaleDegree === 'comp' ? item.sentComp : item.sentSup));
        const goO = container.querySelector('#s2-go-order');
        if (goO) goO.addEventListener('click', () => { tab = 'order'; Audio.play('click'); render(); });
      } else {
        const ch = stage.orderChallenges[chIdx];
        container.querySelectorAll('[data-pick]').forEach((btn) => {
          btn.addEventListener('click', () => {
            picked.push(btn.dataset.pick);
            const solved = picked.length === ch.target.length && picked.every((w, i) => w === ch.target[i]);
            if (solved) { Audio.play('success'); Audio.speak(ch.target.join(' ')); }
            else Audio.play('click');
            render();
          });
        });
        container.querySelectorAll('[data-unpick]').forEach((btn) =>
          btn.addEventListener('click', () => { picked.splice(Number(btn.dataset.unpick), 1); Audio.play('click'); render(); })
        );
        const rst = container.querySelector('#s2-reset');
        if (rst) rst.addEventListener('click', () => { picked = []; Audio.play('click'); render(); });
        const nxt = container.querySelector('#s2-next-ch');
        if (nxt) nxt.addEventListener('click', () => { chIdx += 1; picked = []; Audio.play('click'); render(); });
        const fin = container.querySelector('#s2-finish');
        if (fin) fin.addEventListener('click', () => { Audio.play('fanfare'); onComplete(stage.id); });
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 3: Heartbeat Alarm — Bridges, Clauses & Reported Speech (7 Levels)
     ------------------------------------------------------------------------ */
  function renderHeartbeatBridgeToy(container, stage, onComplete) {
    let tab = 'rescue'; // rescue | flattener
    let lvIdx = 0;
    let selectedTool = null;
    let flatIdx = 0;
    let isFlattened = false;

    function render() {
      const hasFlattener = Array.isArray(stage.reportedFlattener) && stage.reportedFlattener.length > 0;
      const tabsHtml = hasFlattener
        ? `
          <div class="toy-tabs">
            <button class="toy-tab-btn ${tab === 'rescue' ? 'active' : ''}" data-tab="rescue">🚨 1. Heartbeat Rescue (心跳急救 · ${stage.levels.length}关)</button>
            <button class="toy-tab-btn ${tab === 'flattener' ? 'active' : ''}" data-tab="flattener">🔄 2. Reported Flattener (转述语序压平机)</button>
          </div>
        `
        : '';

      let bodyHtml = '';

      if (tab === 'rescue' || !hasFlattener) {
        const lv = stage.levels[lvIdx];
        const isFixed = selectedTool && selectedTool.correct;
        const monitorState = isFixed ? 'alive' : 'alarm';

        bodyHtml = `
          <div class="toy-prompt">
            <span>Rescue ${lvIdx + 1}/${stage.levels.length}: ${lv.mission}</span>
            <span class="toy-hint">Meaning: ${lv.chinese}</span>
          </div>
          <div class="ecg-monitor ${monitorState}">
            <div class="ecg-status-bar">
              <span class="ecg-badge">${
                isFixed
                  ? '💚 SAFE! 1 Main Heart Active — 2nd Event Safely Wrapped'
                  : '🚨 OVERLOAD! Two Verb Hearts Colliding — Drop a Bridge/Wrapper!'
              }</span>
              <span>${isFixed ? 'SAFE' : 'OVERLOAD'}</span>
            </div>
            ${ecgSvg(monitorState)}
          </div>
          <div class="vessel-slots" style="justify-content:center;padding:18px;">
            ${lv.brokenDisplay
              .map((tok) => {
                if (tok === '⚡') {
                  if (selectedTool) {
                    return `<span class="word-chip ${selectedTool.correct ? 'type-capsule' : 'type-verb-alarm'}">${selectedTool.text}</span>`;
                  }
                  return `<span class="word-chip type-verb-alarm">⚡ CRASH</span>`;
                }
                return `<span style="font-size:18px;font-weight:800;">${tok}</span>`;
              })
              .join(' ')}
          </div>
          <div class="chip-bank">
            ${lv.tools.map((t, i) => `<button class="word-chip type-tool" data-tool="${i}">🔧 ${t.text}</button>`).join('')}
          </div>
          <div class="toy-feedback ${selectedTool ? (selectedTool.correct ? 'show success' : 'show error') : ''}">
            ${
              selectedTool
                ? selectedTool.correct
                  ? `🎉 <strong>${lv.fixedSentence}</strong><br/>${selectedTool.note}`
                  : `❌ ${selectedTool.note}`
                : ''
            }
          </div>
          <div class="toy-controls">
            ${isFixed ? '<button class="btn-ghost" id="s3-speak">🔊 Listen</button>' : '<span></span>'}
            ${
              isFixed
                ? lvIdx < stage.levels.length - 1
                  ? '<button class="btn-primary" id="s3-next">Next Rescue →</button>'
                  : hasFlattener
                  ? '<button class="btn-primary" id="s3-go-flat">Try Reported Flattener (转述压平机) →</button>'
                  : '<button class="btn-primary" id="s3-finish">✍️ Go to 1-Min Output Challenge (去完成本阶手打产出) ↓</button>'
                : '<span class="toy-hint">Tap a blue tool chip to resolve the verb collision</span>'
            }
          </div>
        `;
      } else {
        const item = stage.reportedFlattener[flatIdx];
        bodyHtml = `
          <div class="toy-prompt">
            <span>Drop a direct question into a wrapper and flatten its word order (脱引号恢复平语序)!</span>
            <button class="btn-secondary" id="flat-next" style="padding:6px 12px;font-size:12px;">Next Scene (${flatIdx + 1}/${stage.reportedFlattener.length})</button>
          </div>
          <div style="font-size:13px;font-weight:700;color:var(--ink-secondary);margin-bottom:10px;">${item.title}</div>
          <div class="theater-stage" style="margin-bottom:14px;">
            <div style="font-size:13px;font-weight:800;color:var(--ink-muted);margin-bottom:6px;">
              ${isFlattened ? '✅ Flattened Native Order (已压平 · 陈述语序)' : '💬 Direct Question Inside Wrapper (未压平 · 疑问倒装)'}
            </div>
            <div class="live-sentence-display" style="font-size:21px;">
              ${
                isFlattened
                  ? `<span style="color:var(--seed-green);">${item.flat}</span>`
                  : `<span class="hl-aux">${item.wrapper}</span> <span>+</span> <span class="hl-verb">${item.direct}</span>`
              }
            </div>
            <div style="margin-top:10px;font-size:13px;color:${isFlattened ? '#065f46' : 'var(--tension-red)'};font-weight:700;">
              ${isFlattened ? `💡 ${item.note}` : `⚠️ Common Chinglish Trap: ${item.trap}`}
            </div>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
            <button class="btn-accent" id="flat-toggle-btn">
              ${isFlattened ? '↩️ Show Direct Question (看回原问句)' : '⚡ Flatten Word Order (一键压平语序)'}
            </button>
            <button class="btn-ghost" id="flat-speak">🔊 Listen</button>
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Rule: Never invert twice — indirect questions always use calm Subject + Verb order.</span>
            <button class="btn-primary" id="s3-finish">✍️ Go to 1-Min Output Challenge (去完成本阶手打产出) ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
          <span class="toy-level-indicator">${tab === 'rescue' ? `Rescue ${lvIdx + 1} / ${stage.levels.length}` : `Flattener ${flatIdx + 1} / ${stage.reportedFlattener.length}`}</span>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'rescue' || !hasFlattener) {
        const lv = stage.levels[lvIdx];
        container.querySelectorAll('[data-tool]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedTool = lv.tools[Number(btn.dataset.tool)];
            if (selectedTool.correct) { Audio.play('success'); Audio.speak(lv.fixedSentence); }
            else Audio.play('alarm');
            render();
          });
        });
        const spk = container.querySelector('#s3-speak');
        if (spk) spk.addEventListener('click', () => Audio.speak(lv.fixedSentence));
        const nxt = container.querySelector('#s3-next');
        if (nxt) nxt.addEventListener('click', () => { lvIdx += 1; selectedTool = null; Audio.play('click'); render(); });
        const goFlat = container.querySelector('#s3-go-flat');
        if (goFlat) goFlat.addEventListener('click', () => { tab = 'flattener'; Audio.play('click'); render(); });
        const fin = container.querySelector('#s3-finish');
        if (fin) fin.addEventListener('click', () => { Audio.play('fanfare'); onComplete(stage.id); });
      } else {
        const item = stage.reportedFlattener[flatIdx];
        const tog = container.querySelector('#flat-toggle-btn');
        if (tog) {
          tog.addEventListener('click', () => {
            isFlattened = !isFlattened;
            Audio.play(isFlattened ? 'success' : 'click');
            if (isFlattened) Audio.speak(item.flat);
            render();
          });
        }
        const nxtF = container.querySelector('#flat-next');
        if (nxtF) {
          nxtF.addEventListener('click', () => {
            flatIdx = (flatIdx + 1) % stage.reportedFlattener.length;
            isFlattened = false;
            Audio.play('click');
            render();
          });
        }
        const spkF = container.querySelector('#flat-speak');
        if (spkF) spkF.addEventListener('click', () => Audio.speak(isFlattened ? item.flat : item.direct.replace(/"/g, '')));
        const fin = container.querySelector('#s3-finish');
        if (fin) fin.addEventListener('click', () => { Audio.play('fanfare'); onComplete(stage.id); });
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 4: Compressor (with opener capitalization fix) · Spotlight · Phrasal Reactor
     ------------------------------------------------------------------------ */
  function renderCompressorSpotlightToy(container, stage, onComplete) {
    let tab = 'compress'; // compress | spotlight | phrasal
    let compIdx = 0;
    let crushedIds = new Set();
    let spotIdx = 0;
    let spotMode = 'active';
    let pvVerb = 'put';
    let pvPart = 'off';

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'compress' ? 'active' : ''}" data-tab="compress">🗜️ 1. Compressor (液压压缩机)</button>
          <button class="toy-tab-btn ${tab === 'spotlight' ? 'active' : ''}" data-tab="spotlight">🔦 2. Spotlight (主被动聚光灯)</button>
          <button class="toy-tab-btn ${tab === 'phrasal' ? 'active' : ''}" data-tab="phrasal">⚛️ 3. Phrasal Reactor (短语动词反应炉)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'compress') {
        const lv = stage.compressLevels[compIdx];
        const crushableSegs = lv.segments.filter((s) => s.crushable);
        const crushedCount = crushableSegs.filter((s) => crushedIds.has(s.id)).length;
        const allCrushed = crushedCount === crushableSegs.length;
        const smoothness = Math.round(42 + (crushedCount / crushableSegs.length) * 56);

        let capitalizeNextSeg = false;
        const sentenceHtml = lv.segments
          .map((seg) => {
            if (!seg.crushable) {
              let txt = seg.text;
              if (capitalizeNextSeg && txt.trim().length > 0) {
                txt = txt.replace(/^(\s*)([a-z])/, (_, sp, ch) => sp + ch.toUpperCase());
                capitalizeNextSeg = false;
              }
              return `<span>${txt}</span>`;
            }
            const isDone = crushedIds.has(seg.id);
            if (isDone && seg.capitalizeNext) capitalizeNextSeg = true;
            if (isDone && seg.replaceWith) {
              return `<span class="word-chip type-capsule" style="padding:2px 10px;font-size:16px;">${seg.replaceWith}</span>`;
            }
            return `<button class="crushable ${isDone ? 'crushed' : ''}" data-crush="${seg.id}">
              ${isDone ? `crushed (${seg.text})` : `🗜️ ${seg.text}`}
            </button>`;
          })
          .join('');

        bodyHtml = `
          <div class="toy-prompt">
            <span>${lv.title}</span>
            <span class="toy-hint">${lv.zh}</span>
          </div>
          <div class="meter-row">
            <span style="font-size:13px;font-weight:800;">Native Flow (母语丝滑度)</span>
            <div class="meter-track"><div class="meter-fill" style="width:${smoothness}%;"></div></div>
            <span style="font-size:14px;font-weight:900;color:var(--seed-green);">${smoothness}%</span>
          </div>
          <div class="train-sentence">${sentenceHtml}</div>
          <div class="toy-feedback ${allCrushed ? 'show success' : ''}">
            ${allCrushed ? `✨ <strong>Compressed: ${lv.finalSentence}</strong>` : ''}
          </div>
          <div class="toy-controls">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${allCrushed ? '<button class="btn-ghost" id="s4-speak-comp">🔊 Listen</button>' : ''}
              <button class="btn-secondary" id="s4-switch-comp">Next Sentence (${compIdx + 1}/${stage.compressLevels.length}) →</button>
            </div>
            <button class="btn-primary" id="s4-go-spot">Try Spotlight (聚光灯) →</button>
          </div>
        `;
      } else if (tab === 'spotlight') {
        const spot = stage.spotlightPairs[spotIdx];
        bodyHtml = `
          <div class="toy-prompt">
            <span>Flip the Spotlight between Actor (主动) and Result (被动)</span>
            <button class="btn-secondary" id="s4-switch-spot" style="padding:6px 12px;font-size:12px;">Next Scene (${spotIdx + 1}/${stage.spotlightPairs.length})</button>
          </div>
          <div style="font-size:13px;color:var(--ink-secondary);margin-bottom:10px;">${spot.context}</div>
          <div class="seg-group" style="margin-bottom:14px;">
            <button class="seg-btn ${spotMode === 'active' ? 'active' : ''}" data-spot="active">🔦 ${spot.actorLabel}</button>
            <button class="seg-btn ${spotMode === 'passive' ? 'active' : ''}" data-spot="passive">🔦 ${spot.receiverLabel}</button>
          </div>
          <div class="theater-stage" style="margin-bottom:0;padding:18px;">
            <div class="live-sentence-display" style="font-size:21px;">
              ${spotMode === 'active' ? spot.active : spot.passive}
            </div>
            <div style="margin-top:8px;font-size:13px;color:var(--ink-secondary);">
              ${spotMode === 'active' ? spot.activeNote : spot.passiveNote}
            </div>
          </div>
          <div class="toy-controls">
            <button class="btn-ghost" id="s4-speak-spot">🔊 Listen</button>
            <button class="btn-primary" id="s4-go-pv">Fire Up Phrasal Reactor (短语动词反应炉) →</button>
          </div>
        `;
      } else {
        const pr = stage.phrasalReactor;
        const key = `${pvVerb}+${pvPart}`;
        const hit = pr.combos[key];

        bodyHtml = `
          <div class="toy-prompt">
            <span>Collide 1 Core Verb × 1 Space Particle to unlock native Phrasal Verbs (动词乐高反应炉)!</span>
          </div>
          <div class="console-grid">
            <div class="console-panel">
              <div class="console-panel-label">1. Core Verb (极简底座动词)</div>
              <div class="seg-group">
                ${pr.verbs.map((v) => `<button class="seg-btn ${v === pvVerb ? 'active' : ''}" data-pvv="${v}">${v}</button>`).join('')}
              </div>
            </div>
            <div class="console-panel">
              <div class="console-panel-label">2. Space Particle (二阶空间粒子)</div>
              <div class="seg-group">
                ${pr.particles.map((p) => `<button class="seg-btn ${p === pvPart ? 'active' : ''}" data-pvp="${p}">${p}</button>`).join('')}
              </div>
            </div>
          </div>

          <div class="reactor-box">
            ${
              hit
                ? `<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
                    <span style="font-size:44px;">${hit.emoji}</span>
                    <div style="flex:1;min-width:220px;">
                      <div style="font-size:22px;font-weight:900;color:#34d399;">${pvVerb} ${pvPart} <span style="font-size:14px;color:#fde68a;font-weight:700;">≈ ${hit.formal}</span></div>
                      <div style="font-size:13px;color:rgba(255,255,255,0.8);margin:4px 0 8px;">Space Image (物理画面): ${hit.image}</div>
                      <div style="font-size:16px;font-weight:700;background:rgba(255,255,255,0.1);padding:8px 12px;border-radius:8px;">“${hit.ex}”</div>
                    </div>
                  </div>`
                : `<div style="text-align:center;padding:12px;color:rgba(255,255,255,0.75);">
                    <div style="font-size:24px;margin-bottom:4px;">🧪 ${pvVerb} + ${pvPart}</div>
                    <div>No common reaction for this pair — try another particle (e.g. put+off, turn+down, get+over, call+off, give+up)!</div>
                  </div>`
            }
          </div>

          <div class="toy-controls">
            ${hit ? '<button class="btn-ghost" id="pv-speak">🔊 Listen Example</button>' : '<span></span>'}
            <button class="btn-primary" id="s4-finish">✍️ Go to 1-Min Output Challenge (去完成本阶手打产出) ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'compress') {
        const lv = stage.compressLevels[compIdx];
        container.querySelectorAll('[data-crush]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.crush;
            if (!crushedIds.has(id)) {
              crushedIds.add(id);
              Audio.play('crush');
              const segs = lv.segments.filter((s) => s.crushable);
              if (segs.every((s) => crushedIds.has(s.id))) setTimeout(() => Audio.speak(lv.finalSentence), 250);
              render();
            }
          });
        });
        const spk = container.querySelector('#s4-speak-comp');
        if (spk) spk.addEventListener('click', () => Audio.speak(lv.finalSentence));
        const sw = container.querySelector('#s4-switch-comp');
        if (sw) sw.addEventListener('click', () => { compIdx = (compIdx + 1) % stage.compressLevels.length; crushedIds = new Set(); Audio.play('click'); render(); });
        const goSpot = container.querySelector('#s4-go-spot');
        if (goSpot) goSpot.addEventListener('click', () => { tab = 'spotlight'; Audio.play('click'); render(); });
      } else if (tab === 'spotlight') {
        const spot = stage.spotlightPairs[spotIdx];
        container.querySelectorAll('[data-spot]').forEach((b) =>
          b.addEventListener('click', () => { spotMode = b.dataset.spot; Audio.play('click'); Audio.speak(spotMode === 'active' ? spot.active : spot.passive); render(); })
        );
        const sw = container.querySelector('#s4-switch-spot');
        if (sw) sw.addEventListener('click', () => { spotIdx = (spotIdx + 1) % stage.spotlightPairs.length; Audio.play('click'); render(); });
        const spk = container.querySelector('#s4-speak-spot');
        if (spk) spk.addEventListener('click', () => Audio.speak(spotMode === 'active' ? spot.active : spot.passive));
        const goPv = container.querySelector('#s4-go-pv');
        if (goPv) goPv.addEventListener('click', () => { tab = 'phrasal'; Audio.play('click'); render(); });
      } else {
        const hit = stage.phrasalReactor.combos[`${pvVerb}+${pvPart}`];
        container.querySelectorAll('[data-pvv]').forEach((b) =>
          b.addEventListener('click', () => {
            pvVerb = b.dataset.pvv;
            const h = stage.phrasalReactor.combos[`${pvVerb}+${pvPart}`];
            Audio.play(h ? 'success' : 'click');
            if (h) Audio.speak(h.ex);
            render();
          })
        );
        container.querySelectorAll('[data-pvp]').forEach((b) =>
          b.addEventListener('click', () => {
            pvPart = b.dataset.pvp;
            const h = stage.phrasalReactor.combos[`${pvVerb}+${pvPart}`];
            Audio.play(h ? 'success' : 'click');
            if (h) Audio.speak(h.ex);
            render();
          })
        );
        const spk = container.querySelector('#pv-speak');
        if (spk && hit) spk.addEventListener('click', () => Audio.speak(hit.ex));
        const fin = container.querySelector('#s4-finish');
        if (fin) fin.addEventListener('click', () => { Audio.play('fanfare'); onComplete(stage.id); });
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 5: Tone Mixer (with dedicated Listen btn) · Perfect Beam · Parallel Universe
     ------------------------------------------------------------------------ */
  function renderTonePerfectToy(container, stage, onComplete) {
    let tab = 'tone'; // tone | perfect | parallel
    let scIdx = 0;
    let toneIdx = 0;
    let perfIdx = 0;
    let perfMode = 'past';
    let parIdx = 0;
    let parMode = 'reality'; // reality | whatif

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'tone' ? 'active' : ''}" data-tab="tone">🎚️ 1. Tone Mixer (防社死旋钮)</button>
          <button class="toy-tab-btn ${tab === 'perfect' ? 'active' : ''}" data-tab="perfect">⚡ 2. Perfect Beam (完成体光束)</button>
          <button class="toy-tab-btn ${tab === 'parallel' ? 'active' : ''}" data-tab="parallel">🌌 3. Parallel Universe (虚拟拨片)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'tone') {
        const sc = stage.toneScenarios[scIdx];
        const curTone = sc.levels[toneIdx];
        bodyHtml = `
          <div style="display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap;">
            ${stage.toneScenarios
              .map((item, i) => `<button class="seg-btn ${i === scIdx ? 'active' : ''}" style="flex:0 0 auto;font-size:12px;padding:6px 10px;" data-tsc="${i}">${item.name}</button>`)
              .join('')}
          </div>
          <div class="toy-prompt"><span>${sc.prompt}</span></div>
          <div class="seg-group" style="margin-bottom:14px;">
            ${sc.levels.map((lv, i) => `<button class="seg-btn ${i === toneIdx ? 'active' : ''}" data-tone="${i}">Dial ${i + 1}: ${lv.modal}</button>`).join('')}
          </div>
          <div class="boss-reaction-box" style="border-left:5px solid ${curTone.toneColor};">
            <div class="boss-avatar">${curTone.avatar}</div>
            <div style="flex:1;">
              <div style="font-size:19px;font-weight:900;margin-bottom:4px;">${curTone.sentence}</div>
              <div style="font-size:14px;font-weight:800;color:${curTone.toneColor};">${curTone.reactionTitle}</div>
              <div style="font-size:13px;color:var(--ink-secondary);margin-top:2px;">${curTone.reactionDesc}</div>
            </div>
          </div>
          <div class="toy-controls">
            <button class="btn-ghost" id="s5-speak-tone">🔊 Listen Tone (朗读语气)</button>
            <button class="btn-primary" id="s5-go-perf">Try Present Perfect Beam (完成体光束) →</button>
          </div>
        `;
      } else if (tab === 'perfect') {
        const pair = stage.perfectPairs[perfIdx];
        const curPerf = pair[perfMode];
        bodyHtml = `
          <div class="toy-prompt">
            <span>Compare Simple Past (孤立点) vs Present Perfect (过去连此刻光束)</span>
            <button class="btn-secondary" id="s5-next-pair" style="padding:6px 12px;font-size:12px;">Next Example (${perfIdx + 1}/${stage.perfectPairs.length})</button>
          </div>
          <div style="font-size:13px;font-weight:700;color:var(--ink-secondary);margin-bottom:10px;">${pair.title}</div>
          <div class="seg-group" style="margin-bottom:14px;">
            <button class="seg-btn ${perfMode === 'past' ? 'active' : ''}" data-perf="past">Simple Past (孤立过去点)</button>
            <button class="seg-btn ${perfMode === 'perfect' ? 'active' : ''}" data-perf="perfect">Present Perfect: have + done (连向此刻)</button>
          </div>
          <div class="theater-stage" style="margin-bottom:0;padding:18px;">
            <div class="live-sentence-display" style="font-size:21px;margin-bottom:10px;">${curPerf.sentence}</div>
            <div style="font-family:var(--font-mono);font-size:13px;font-weight:700;color:var(--insight-indigo);margin-bottom:6px;">${curPerf.visual}</div>
            <div style="font-size:13px;color:var(--ink-secondary);">${curPerf.explain}</div>
          </div>
          <div class="toy-controls">
            <button class="btn-ghost" id="s5-speak-perf">🔊 Listen</button>
            <button class="btn-primary" id="s5-go-par">Enter Parallel Universe (平行宇宙拨片) →</button>
          </div>
        `;
      } else {
        const pair = stage.parallelPairs[parIdx];
        const cur = pair[parMode];
        bodyHtml = `
          <div class="toy-prompt">
            <span>Flip between Reality (现实) and Parallel Universe (平行宇宙 · 动词集体后退一格)!</span>
            <button class="btn-secondary" id="par-next" style="padding:6px 12px;font-size:12px;">Next Scene (${parIdx + 1}/${stage.parallelPairs.length})</button>
          </div>
          <div style="font-size:13px;font-weight:700;color:var(--ink-secondary);margin-bottom:10px;">${pair.title}</div>
          <div class="seg-group" style="margin-bottom:14px;">
            <button class="seg-btn ${parMode === 'reality' ? 'active' : ''}" data-par="reality">🌍 Reality (真实世界)</button>
            <button class="seg-btn ${parMode === 'whatif' ? 'active' : ''}" data-par="whatif">🌌 What-If Parallel Universe (虚拟/遗憾)</button>
          </div>
          <div class="parallel-box ${parMode}">
            <div style="font-size:22px;font-weight:900;margin-bottom:8px;color:${parMode === 'whatif' ? '#4c1d95' : 'var(--ink-primary)'};">
              ${cur.sentence}
            </div>
            <div style="font-size:14px;color:var(--ink-secondary);">${cur.note}</div>
          </div>
          <div class="toy-controls">
            <button class="btn-ghost" id="par-speak">🔊 Listen</button>
            <button class="btn-primary" id="s5-finish">✍️ Go to Final Output Challenge (去完成终阶手打产出) ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'tone') {
        const sc = stage.toneScenarios[scIdx];
        container.querySelectorAll('[data-tsc]').forEach((b) => b.addEventListener('click', () => { scIdx = Number(b.dataset.tsc); toneIdx = 0; Audio.play('click'); render(); }));
        container.querySelectorAll('[data-tone]').forEach((b) => b.addEventListener('click', () => { toneIdx = Number(b.dataset.tone); Audio.play(toneIdx === 0 ? 'alarm' : 'click'); Audio.speak(sc.levels[toneIdx].sentence); render(); }));
        const spk = container.querySelector('#s5-speak-tone');
        if (spk) spk.addEventListener('click', () => Audio.speak(sc.levels[toneIdx].sentence));
        const goP = container.querySelector('#s5-go-perf');
        if (goP) goP.addEventListener('click', () => { tab = 'perfect'; Audio.play('click'); render(); });
      } else if (tab === 'perfect') {
        const pair = stage.perfectPairs[perfIdx];
        container.querySelectorAll('[data-perf]').forEach((b) => b.addEventListener('click', () => { perfMode = b.dataset.perf; Audio.play('click'); Audio.speak(pair[perfMode].sentence); render(); }));
        const nxt = container.querySelector('#s5-next-pair');
        if (nxt) nxt.addEventListener('click', () => { perfIdx = (perfIdx + 1) % stage.perfectPairs.length; Audio.play('click'); render(); });
        const spk = container.querySelector('#s5-speak-perf');
        if (spk) spk.addEventListener('click', () => Audio.speak(pair[perfMode].sentence));
        const goPar = container.querySelector('#s5-go-par');
        if (goPar) goPar.addEventListener('click', () => { tab = 'parallel'; Audio.play('click'); render(); });
      } else {
        const pair = stage.parallelPairs[parIdx];
        container.querySelectorAll('[data-par]').forEach((b) => b.addEventListener('click', () => { parMode = b.dataset.par; Audio.play('click'); Audio.speak(pair[parMode].sentence); render(); }));
        const nxt = container.querySelector('#par-next');
        if (nxt) nxt.addEventListener('click', () => { parIdx = (parIdx + 1) % stage.parallelPairs.length; Audio.play('click'); render(); });
        const spk = container.querySelector('#par-speak');
        if (spk) spk.addEventListener('click', () => Audio.speak(pair[parMode].sentence));
        const fin = container.querySelector('#s5-finish');
        if (fin) fin.addEventListener('click', () => { Audio.play('fanfare'); onComplete(stage.id); });
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     60-SECOND VIRAL QUIZ + ENGLISH-WORD-SAFE CANVAS PNG POSTER
     ------------------------------------------------------------------------ */
  function wrapTextBilingual(ctx, text, x, y, maxWidth, lineHeight) {
    // Keep English words intact while allowing CJK characters to wrap cleanly
    const tokens = text.match(/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]|[^\s\u4e00-\u9fff]+|\s+/g) || [text];
    let line = '';
    let curY = y;
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const testLine = line + tok;
      if (ctx.measureText(testLine).width > maxWidth && line.trim().length > 0) {
        ctx.fillText(line.trimEnd(), x, curY);
        line = tok.trimStart();
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line.trim().length > 0) {
      ctx.fillText(line.trimEnd(), x, curY);
    }
  }

  function drawPosterCanvas(canvas, archetype, score, total) {
    const ctx = canvas.getContext('2d');
    const W = 720;
    const H = 940;
    canvas.width = W;
    canvas.height = H;

    ctx.fillStyle = '#faf8f4';
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = '#1a1918';
    ctx.lineWidth = 6;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    ctx.fillStyle = '#1a1918';
    ctx.fillRect(24, 24, W - 48, 92);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText('🌱 Living English · 60s Brain Diagnosis (防翻车体检)', 52, 80);

    ctx.fillStyle = archetype.color;
    ctx.fillRect(56, 148, 220, 40);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 19px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(archetype.badge, 74, 175);

    ctx.font = '92px serif';
    ctx.fillText(archetype.emoji, 56, 296);

    ctx.fillStyle = '#1a1918';
    ctx.font = '900 34px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    wrapTextBilingual(ctx, archetype.title, 56, 366, W - 112, 44);

    ctx.fillStyle = '#f2eee6';
    ctx.fillRect(56, 442, W - 112, 62);
    ctx.fillStyle = '#1a1918';
    ctx.font = 'bold 23px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(`Gut-Reaction Score (直觉防翻车分): ${score} / ${total}`, 80, 481);

    ctx.fillStyle = '#57534e';
    ctx.font = 'bold 23px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    wrapTextBilingual(ctx, archetype.roast, 56, 550, W - 112, 36);

    ctx.fillStyle = '#e7f7f0';
    ctx.fillRect(56, 694, W - 112, 134);
    ctx.strokeStyle = '#0f9d68';
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 694, W - 112, 134);
    ctx.fillStyle = '#065f46';
    ctx.font = 'bold 21px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    wrapTextBilingual(ctx, archetype.patch, 78, 742, W - 156, 34);

    const liveUrl =
      window.location && (window.location.protocol === 'http:' || window.location.protocol === 'https:')
        ? `Play free: ${window.location.origin}${window.location.pathname}`
        : 'Living English (活体英语) — Play 2 mins, grow your own English system';
    ctx.fillStyle = '#8a837a';
    ctx.font = '600 16px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    wrapTextBilingual(ctx, liveUrl, 56, 876, W - 112, 24);
  }

  function renderDiagnosticQuiz(container, quizData, onJumpToStage) {
    let phase = 'intro';
    let qIdx = 0;
    let score = 0;
    let tagCounts = { dual: 0, nuke: 0, train: 0, smooth: 0 };
    let lastRoast = null;
    let timerId = null;
    let timeLeft = quizData.timePerQuestion;

    function clearTimer() {
      if (timerId) { clearInterval(timerId); timerId = null; }
    }

    function startQuestionTimer() {
      clearTimer();
      timeLeft = quizData.timePerQuestion;
      timerId = setInterval(() => {
        timeLeft = Math.max(0, +(timeLeft - 0.1).toFixed(1));
        const fill = container.querySelector('#quiz-timer-fill');
        const txt = container.querySelector('#quiz-timer-txt');
        if (fill) fill.style.width = `${(timeLeft / quizData.timePerQuestion) * 100}%`;
        if (txt) txt.textContent = `${Math.ceil(timeLeft)}s`;
        if (timeLeft <= 0) {
          clearTimer();
          tagCounts.dual += 1;
          lastRoast = { correct: false, text: '⏰ Time\'s up (超时卡壳)! In a real chat, the native speaker already smiled and moved on…' };
          Audio.play('alarm');
          render();
        }
      }, 100);
    }

    function pickArchetype() {
      if (score >= 6) return quizData.archetypes.smooth;
      if (tagCounts.nuke >= tagCounts.dual && tagCounts.nuke >= tagCounts.train && tagCounts.nuke > 0) return quizData.archetypes.nuke;
      if (tagCounts.train >= tagCounts.dual && tagCounts.train > 0) return quizData.archetypes.train;
      return quizData.archetypes.dual;
    }

    function render() {
      if (phase === 'intro') {
        container.innerHTML = `
          <div class="quiz-card">
            <span class="stage-eyebrow" style="background:var(--tension-red-bg);color:var(--tension-red);">⚡ Viral Mini-Test · Shareable PNG Poster</span>
            <h2 class="stage-title">${quizData.title}</h2>
            <p class="stage-subtitle">${quizData.subtitle}</p>
            <div style="margin:20px 0;padding:16px;background:var(--bg-subtle);border-radius:12px;font-size:14px;">
              <strong>Rules:</strong> ${quizData.questions.length} high-frequency traps, <strong>${quizData.timePerQuestion} seconds</strong> each. Trust your gut — finish to unlock your PNG Diagnosis Poster!
            </div>
            <button class="btn-primary" id="quiz-start-btn">🚀 Start 60s Check (开始体检)</button>
          </div>
        `;
        container.querySelector('#quiz-start-btn').addEventListener('click', () => {
          phase = 'playing'; qIdx = 0; score = 0; tagCounts = { dual: 0, nuke: 0, train: 0, smooth: 0 }; lastRoast = null;
          Audio.play('click'); render(); startQuestionTimer();
        });
        return;
      }

      if (phase === 'playing') {
        const q = quizData.questions[qIdx];
        container.innerHTML = `
          <div class="quiz-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge-level">Q ${qIdx + 1} / ${quizData.questions.length}</span>
              <span style="font-family:var(--font-mono);font-weight:800;color:var(--tension-red);" id="quiz-timer-txt">${Math.ceil(timeLeft)}s</span>
            </div>
            <div class="quiz-timer-bar"><div class="quiz-timer-fill" id="quiz-timer-fill" style="width:${(timeLeft / quizData.timePerQuestion) * 100}%;"></div></div>
            <h3 style="font-size:21px;font-weight:900;line-height:1.35;">${q.q}</h3>
            <div class="quiz-options">
              ${q.options.map((opt, i) => `<button class="quiz-option-btn" data-opt="${i}" ${lastRoast ? 'disabled style="opacity:0.65;"' : ''}>${opt.text}</button>`).join('')}
            </div>
            ${
              lastRoast
                ? `<div class="toy-feedback show ${lastRoast.correct ? 'success' : 'error'}" style="margin-top:16px;"><strong>${lastRoast.text}</strong></div>
                  <div style="margin-top:16px;text-align:right;"><button class="btn-primary" id="quiz-next-btn">${qIdx < quizData.questions.length - 1 ? 'Next Question →' : 'See My Diagnosis Poster 🔥'}</button></div>`
                : ''
            }
          </div>
        `;

        if (!lastRoast) {
          container.querySelectorAll('[data-opt]').forEach((btn) => {
            btn.addEventListener('click', () => {
              clearTimer();
              const opt = q.options[Number(btn.dataset.opt)];
              score += opt.score;
              tagCounts[opt.tag] = (tagCounts[opt.tag] || 0) + 1;
              lastRoast = { correct: opt.score > 0, text: opt.roast };
              Audio.play(opt.score > 0 ? 'success' : 'alarm');
              render();
            });
          });
        } else {
          container.querySelector('#quiz-next-btn').addEventListener('click', () => {
            if (qIdx < quizData.questions.length - 1) { qIdx += 1; lastRoast = null; Audio.play('click'); render(); startQuestionTimer(); }
            else { phase = 'result'; Audio.play('fanfare'); render(); }
          });
        }
        return;
      }

      const arch = pickArchetype();
      container.innerHTML = `
        <div class="quiz-card">
          <div style="text-align:center;">
            <span class="stage-eyebrow" style="background:var(--warm-amber-bg);color:var(--warm-amber);">${arch.badge}</span>
            <h2 class="stage-title">${arch.emoji} ${arch.title}</h2>
            <p style="font-size:15px;color:var(--ink-secondary);max-width:56ch;margin:0 auto;">${arch.roast}</p>
          </div>
          <div class="poster-preview-wrap">
            <canvas id="diagnosis-poster" style="display:none;"></canvas>
            <img id="diagnosis-poster-img" class="poster-canvas" style="width:360px;" alt="Living English Diagnosis Poster" />
            <div style="font-size:12px;color:var(--ink-muted);">📱 Mobile / WeChat: Long-press poster above to save (手机/微信可长按上方海报保存)</div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
              <button class="btn-primary" id="btn-download-poster">📥 Save Poster (保存PNG海报)</button>
              <button class="btn-accent" id="btn-go-patch">🚀 Open My Patch Toy (去玩补丁玩具)</button>
              <button class="btn-secondary" id="btn-retry-quiz">🔄 Retry</button>
            </div>
          </div>
        </div>
      `;

      const canvas = container.querySelector('#diagnosis-poster');
      drawPosterCanvas(canvas, arch, score, quizData.questions.length);
      const posterDataUrl = canvas.toDataURL('image/png');
      const posterImg = container.querySelector('#diagnosis-poster-img');
      if (posterImg) posterImg.src = posterDataUrl;

      container.querySelector('#btn-download-poster').addEventListener('click', () => {
        const link = document.createElement('a');
        link.download = 'Living-English-Diagnosis.png';
        link.href = posterDataUrl;
        link.click();
        Audio.play('success');
      });
      container.querySelector('#btn-go-patch').addEventListener('click', () => { Audio.play('click'); onJumpToStage(arch.recommendStage); });
      container.querySelector('#btn-retry-quiz').addEventListener('click', () => { phase = 'intro'; Audio.play('click'); render(); });
    }

    render();
    return () => clearTimer();
  }

  /* ------------------------------------------------------------------------
     UNIVERSAL MICRO-STORY & 1-MIN ACTIVE TYPED OUTPUT LAB (Stages 0–5)
     ------------------------------------------------------------------------ */
  function normalizeAnswer(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, ' ')
      .replace(/[.!?]+$/, '');
  }

  const OUTPUT_STORAGE_KEY = 'living_english_outputs_v1';

  function loadSavedOutputs(stageId) {
    try {
      const raw = localStorage.getItem(OUTPUT_STORAGE_KEY);
      const map = raw ? JSON.parse(raw) : {};
      return Array.isArray(map[stageId]) ? map[stageId] : null;
    } catch (_) {
      return null;
    }
  }

  function saveStageOutputs(stageId, states) {
    try {
      const raw = localStorage.getItem(OUTPUT_STORAGE_KEY);
      const map = raw ? JSON.parse(raw) : {};
      map[stageId] = states.map((s) => ({
        value: s.value,
        status: s.status === 'passed' ? 'passed' : 'idle'
      }));
      localStorage.setItem(OUTPUT_STORAGE_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function renderOutputLab(container, stage, onComplete) {
    if (!stage.story || !stage.outputTasks) {
      container.style.display = 'none';
      return;
    }

    const saved = loadSavedOutputs(stage.id);
    const states = stage.outputTasks.map((_, idx) => {
      const prev = saved && saved[idx];
      return {
        value: prev && typeof prev.value === 'string' ? prev.value : '',
        status: prev && prev.status === 'passed' ? 'passed' : 'idle',
        showHint: false
      };
    });
    let showStoryZh = false;
    let blindStory = false;
    let revealedStoryLines = new Set();

    function render(focusIdx) {
      const passedCount = states.filter((s) => s.status === 'passed').length;
      const allPassed = passedCount === stage.outputTasks.length;

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill" style="background:var(--insight-indigo);">Closed Loop · Output</span>
            <span class="toy-name">✍️ Micro-Story & 1-Min Active Output (微短文与手打产出)</span>
          </div>
          <span class="toy-level-indicator">Typed Output ${passedCount} / ${stage.outputTasks.length}</span>
        </div>
        <div class="toy-body">
          <div class="story-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <strong style="font-size:15px;">${stage.story.title}</strong>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn-ghost ${blindStory ? 'active-slow' : ''}" id="out-toggle-blind" style="padding:6px 11px;font-size:12px;">${blindStory ? '👁️ Reveal Text (取消盲听)' : '🙈 Blind Listen (盲听遮罩)'}</button>
                ${
                  stage.story.zh && stage.story.zh.length
                    ? `<button class="btn-ghost" id="out-toggle-zh" style="padding:6px 12px;font-size:12px;">${showStoryZh ? '🙈 Hide CN (隐藏中文)' : '🈶 Show CN (中文对照)'}</button>`
                    : ''
                }
                <button class="btn-ghost" id="out-speak-story" style="padding:6px 12px;font-size:12px;">🔊 Listen Full Story (听完整短文)</button>
              </div>
            </div>
            <div class="story-lines">
              ${stage.story.lines
                .map((line, i) => {
                  const isBlurred = blindStory && !revealedStoryLines.has(i);
                  return `<button class="story-line-btn" data-story-line="${i}" title="${isBlurred ? 'Tap to listen & reveal this line' : 'Tap to speak this line (点击单句点读)'}">
                    <span class="story-line-text">
                      <span class="${isBlurred ? 'blind-blur' : ''}">${line}</span>
                      ${showStoryZh && stage.story.zh && stage.story.zh[i] ? `<span class="story-line-zh">${stage.story.zh[i]}</span>` : ''}
                    </span>
                    <span class="story-line-icon">🔊</span>
                  </button>`;
                })
                .join('')}
            </div>
          </div>

          <div class="toy-prompt">
            <span>Type your own answers to unlock this stage (手打通过全部 3 题即可点亮本阶进度，支持填词或整句):</span>
          </div>

          <div class="output-list">
            ${stage.outputTasks
              .map((task, idx) => {
                const st = states[idx];
                const fullSent = task.fullSentence || task.answers[0];
                return `
                  <div class="output-item ${st.status}">
                    <div class="output-prompt">${task.prompt}</div>
                    <div class="output-input-row">
                      <input
                        type="text"
                        class="output-input"
                        data-out-input="${idx}"
                        value="${st.value.replace(/"/g, '&quot;')}"
                        placeholder="${task.placeholder}"
                        autocomplete="off"
                        spellcheck="false"
                        ${st.status === 'passed' ? 'disabled' : ''}
                      />
                      ${
                        st.status === 'passed'
                          ? `<button class="btn-ghost" data-out-speak="${idx}" style="padding:7px 12px;color:var(--seed-green);font-weight:800;">✅ 🔊 ${fullSent}</button>`
                          : `<button class="btn-accent" data-out-check="${idx}" style="padding:9px 14px;">Check (检查)</button>
                             <button class="btn-ghost" data-out-hint="${idx}" style="padding:9px 12px;">💡 Hint</button>`
                      }
                    </div>
                    ${
                      st.status === 'wrong'
                        ? (() => {
                            const repair =
                              window.COGNITIVE_LAYER && typeof window.COGNITIVE_LAYER.diagnoseOutput === 'function'
                                ? window.COGNITIVE_LAYER.diagnoseOutput(stage.id, idx, st.value)
                                : 'Return to the stage mechanism above or tap Hint.';
                            return `<div class="output-repair-box"><strong>❌ Not quite yet.</strong> ${repair}</div>`;
                          })()
                        : ''
                    }
                    ${st.showHint ? `<div style="margin-top:6px;font-size:13px;color:var(--insight-indigo);font-weight:600;">💡 ${task.hint}</div>` : ''}
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="toy-controls">
            <span class="toy-hint">${allPassed ? '🎉 All 3 active outputs verified!' : 'Press Enter or click Check on each prompt'}</span>
            <button class="btn-primary" id="out-complete-stage" ${allPassed ? '' : 'disabled style="opacity:0.45;cursor:not-allowed;"'}>
              ${allPassed ? '✨ Mark Stage Complete (点亮本阶并生长) →' : `🔒 Pass ${stage.outputTasks.length - passedCount} more to complete`}
            </button>
          </div>
        </div>
      `;

      const toggleBlind = container.querySelector('#out-toggle-blind');
      if (toggleBlind) {
        toggleBlind.addEventListener('click', () => {
          blindStory = !blindStory;
          revealedStoryLines = new Set();
          Audio.play('click');
          render();
        });
      }

      const toggleZh = container.querySelector('#out-toggle-zh');
      if (toggleZh) {
        toggleZh.addEventListener('click', () => {
          showStoryZh = !showStoryZh;
          Audio.play('click');
          render();
        });
      }

      const speakStory = container.querySelector('#out-speak-story');
      if (speakStory) {
        speakStory.addEventListener('click', () => Audio.speak(stage.story.lines.join(' ')));
      }

      container.querySelectorAll('[data-story-line]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.storyLine);
          if (blindStory && !revealedStoryLines.has(i)) {
            revealedStoryLines.add(i);
            render();
          }
          const line = stage.story.lines[i];
          if (line) Audio.speak(line);
        });
      });

      container.querySelectorAll('[data-out-speak]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const task = stage.outputTasks[Number(btn.dataset.outSpeak)];
          if (task) Audio.speak(task.fullSentence || task.answers[0]);
        });
      });

      function checkOne(idx) {
        const inputEl = container.querySelector(`[data-out-input="${idx}"]`);
        if (inputEl) states[idx].value = inputEl.value;
        const val = normalizeAnswer(states[idx].value);
        const task = stage.outputTasks[idx];
        const ok = task.answers.some((a) => normalizeAnswer(a) === val);
        let nextFocus = idx;
        if (ok) {
          states[idx].status = 'passed';
          saveStageOutputs(stage.id, states);
          Audio.play('success');
          Audio.speak(task.fullSentence || task.answers[0]);
          nextFocus = states.findIndex((s) => s.status !== 'passed');
        } else {
          states[idx].status = 'wrong';
          Audio.play('alarm');
        }
        render(nextFocus);
      }

      if (typeof focusIdx === 'number' && focusIdx >= 0) {
        const targetInput = container.querySelector(`[data-out-input="${focusIdx}"]`);
        if (targetInput && !targetInput.disabled) {
          targetInput.focus();
          targetInput.setSelectionRange(targetInput.value.length, targetInput.value.length);
        }
      }

      container.querySelectorAll('[data-out-input]').forEach((inp) => {
        const idx = Number(inp.dataset.outInput);
        inp.addEventListener('input', () => {
          states[idx].value = inp.value;
          saveStageOutputs(stage.id, states);
        });
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') checkOne(idx);
        });
      });

      container.querySelectorAll('[data-out-check]').forEach((btn) => {
        btn.addEventListener('click', () => checkOne(Number(btn.dataset.outCheck)));
      });

      container.querySelectorAll('[data-out-hint]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.outHint);
          states[idx].showHint = !states[idx].showHint;
          Audio.play('click');
          render();
        });
      });

      const finBtn = container.querySelector('#out-complete-stage');
      if (finBtn && allPassed) {
        finBtn.addEventListener('click', () => {
          Audio.play('fanfare');
          onComplete(stage.id);
        });
      }
    }

    render();
  }

  return {
    renderSeedHeartToy,
    renderTimeConsoleToy,
    renderSpatialBoxToy,
    renderHeartbeatBridgeToy,
    renderCompressorSpotlightToy,
    renderTonePerfectToy,
    renderOutputLab,
    renderDiagnosticQuiz
  };
})();
