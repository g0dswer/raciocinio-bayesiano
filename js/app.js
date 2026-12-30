

// 3. Global Application State
const state = {
  audienceMode: 'intuitive', // 'intuitive' | 'clinical'
  activeSection: 'comece',
  reasoningPath: 'deductive', // 'deductive' | 'inductive'
  trapSe: 2,
  trapSp: 98,
  simPresetId: 'brudzinski',
  simOutcome: 'positive', // 'positive' | 'negative'
  simPretest: 20.0,
  simSe: 2.0,
  simSp: 98.0,
  galleryFilter: 'all',
  activeCaseIndex: 0,
  activeCaseScenarioIndex: 0,
  activeCaseAppliedSteps: []
};

let bayesChartInstance = null;

function syncSimSliders() {
  document.getElementById('sim-pretest-slider').value = pretestToSlider(state.simPretest);
  document.getElementById('sim-se-slider').value = state.simSe;
  document.getElementById('sim-sp-slider').value = state.simSp;
}

// ==========================================
// AUDIENCE MODE & NAVIGATION
// ==========================================
function setAudienceMode(mode) {
  state.audienceMode = mode;
  const btnIntuitive = document.getElementById('btn-mode-intuitive');
  const btnClinical = document.getElementById('btn-mode-clinical');
  const badge = document.getElementById('audience-badge');
  const desc = document.getElementById('audience-description');

  if (mode === 'intuitive') {
    btnIntuitive.className = 'px-3 py-1.5 rounded-lg text-xs font-medium transition-all bg-sky-500 text-slate-950 shadow';
    btnClinical.className = 'px-3 py-1.5 rounded-lg text-xs font-medium transition-all text-slate-300 hover:text-white';
    badge.textContent = t('Modo Intuitivo (Geral & Estudantes)');
    badge.className = 'px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-300';
    desc.textContent = t('Explicações diretas sem jargão pesado, usando exemplos com grupos de pessoas para mostrar por que nenhum sinal ou exame fecha diagnóstico sozinho.');
  } else {
    btnClinical.className = 'px-3 py-1.5 rounded-lg text-xs font-medium transition-all bg-indigo-600 text-white shadow';
    btnIntuitive.className = 'px-3 py-1.5 rounded-lg text-xs font-medium transition-all text-slate-300 hover:text-white';
    badge.textContent = t('Modo Clínico & Epidemiológico (Médicos)');
    badge.className = 'px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300';
    desc.textContent = t('Linguagem técnica (probabilidade condicional, fórmula de Bayes) e exibição dos vieses cognitivos associados a cada sinal na Seção 3.');
  }

  selectReasoningPath(state.reasoningPath);
  updateTrapDemo();
  updateSimulatorUI();
  renderGallery();
  renderClinicalCase();
}

function switchSection(sectionId) {
  state.activeSection = sectionId;
  const sections = ['comece', 'mito', 'simulador', 'galeria', 'casos', 'referencias'];
  sections.forEach(id => {
    const el = document.getElementById('section-' + id);
    const btn = document.getElementById('tab-btn-' + id);
    btn.setAttribute('aria-selected', id === sectionId ? 'true' : 'false');
    btn.tabIndex = id === sectionId ? 0 : -1; // roving tabindex: Tab enters the tab list once; arrows move inside it
    if (id === sectionId) {
      el.classList.remove('hidden');
      btn.className = 'tab-nav-btn px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all bg-sky-500/15 text-sky-300 border border-sky-500/30';
    } else {
      el.classList.add('hidden');
      btn.className = 'tab-nav-btn px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all text-slate-400 hover:text-slate-200 hover:bg-slate-900';
    }
  });

  if (sectionId === 'simulador') {
    updateSimulatorUI();
  } else if (sectionId === 'galeria') {
    renderGallery();
  } else if (sectionId === 'casos') {
    renderClinicalCase();
  }
}

// ==========================================
// SECTION 1 INTERACTIVITY: DEDUCTIVE VS INDUCTIVE & TRAP DEMO
// ==========================================
function selectReasoningPath(path) {
  state.reasoningPath = path;
  const btnDed = document.getElementById('btn-path-deductive');
  const btnInd = document.getElementById('btn-path-inductive');
  const detail = document.getElementById('reasoning-path-detail');

  if (path === 'deductive') {
    btnDed.className = 'p-3.5 rounded-xl border text-left transition-all bg-sky-500/15 border-sky-500/40 text-white';
    btnInd.className = 'p-3.5 rounded-xl border text-left transition-all bg-slate-900/70 border-slate-700/70 text-slate-300 hover:border-slate-600';
    detail.innerHTML = `
      <div class="flex items-center justify-between text-xs font-semibold text-sky-300">
        <span>${t('Direção da Pesquisa (Causas → Efeitos)')}</span>
        <span class="font-mono-num">${t('Sensibilidade = P(T+ | D+)')}</span>
      </div>
      <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">
        ${state.audienceMode === 'intuitive'
          ? t('Imagine que você já sabe que 100 pessoas têm Lúpus e faz o exame FAN nelas: <strong>96 dão positivo</strong> (Sensibilidade de 96%). É um raciocínio fácil, mas no consultório você <em>não sabe</em> de antemão quem tem a doença!')
          : t('No estudo de validação diagnóstica, parte-se de indivíduos sabidamente doentes pelo padrão-ouro (<span class="font-mono-num">D+</span>) para medir a proporção de testes positivos (<span class="font-mono-num">P(T+|D+)</span>). É uma probabilidade direta (dedutiva), que não responde à dúvida clínica real diante de um paciente com status desconhecido.')}
      </p>
      <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs font-mono-num text-slate-300">
        ${t('Pergunta respondida: "Se o paciente já tem a doença, qual a chance de o sinal estar presente?"')}
      </div>
    `;
  } else {
    btnInd.className = 'p-3.5 rounded-xl border text-left transition-all bg-emerald-500/15 border-emerald-500/40 text-white';
    btnDed.className = 'p-3.5 rounded-xl border text-left transition-all bg-slate-900/70 border-slate-700/70 text-slate-300 hover:border-slate-600';
    detail.innerHTML = `
      <div class="flex items-center justify-between text-xs font-semibold text-emerald-300">
        <span>${t('Direção da Clínica Real (Efeitos → Causas)')}</span>
        <span class="font-mono-num">${t('VPP = P(D+ | T+)')}</span>
      </div>
      <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">
        ${state.audienceMode === 'intuitive'
          ? t('Na vida real, o paciente chega com o exame positivo e pergunta: <strong>"Doutor, eu tenho a doença?"</strong>. Se a doença é rara (5 em 10.000 pessoas) e o exame dá positivo em 14% de quem <em>não</em> tem a doença, então em 10.000 pessoas haverá ~5 positivos verdadeiros e ~1.400 alarmes falsos, ou seja, <strong>~290 alarmes falsos para cada doente</strong>. A chance real de estar doente é de apenas <strong>~0,34%</strong>.')
          : t('Na prática clínica, raciocinamos no sentido inverso (indutivo / probabilidade reversa): dado o efeito observado (<span class="font-mono-num">T+</span>), qual a probabilidade da causa (<span class="font-mono-num">D+</span>)? Pela Regra de Bayes: <span class="font-mono-num">P(D+|T+) = [P(D+) × Se] / [P(D+) × Se + (1 - P(D+)) × (1 - Sp)]</span>.')}
      </p>
      <div class="p-2.5 rounded-lg bg-slate-950/80 border border-emerald-500/30 text-xs font-mono-num text-emerald-300">
        ${t('Pergunta respondida: "Dado que o sinal/teste veio positivo neste paciente, qual a probabilidade dele realmente ter a doença?"')}
      </div>
    `;
  }
}

function setTrapPreset(se, sp) {
  document.getElementById('trap-se-slider').value = se;
  document.getElementById('trap-sp-slider').value = sp;
  updateTrapDemo();
}

function updateTrapDemo() {
  const se = parseFloat(document.getElementById('trap-se-slider').value);
  const sp = parseFloat(document.getElementById('trap-sp-slider').value);
  state.trapSe = se;
  state.trapSp = sp;

  document.getElementById('trap-se-val').textContent = fmt(se, 0) + '%';
  document.getElementById('trap-sp-val').textContent = fmt(sp, 0) + '%';

  const sum = se + sp;
  const lrPos = calcLRPos(se, sp);
  const lrNeg = calcLRNeg(se, sp);
  const fpr = 100 - sp;

  const sumEl = document.getElementById('trap-sum-readout');
  const lrPosEl = document.getElementById('trap-lrpos-readout');
  const lrNegEl = document.getElementById('trap-lrneg-readout');
  const boxEl = document.getElementById('trap-result-box');
  const textEl = document.getElementById('trap-explanation-text');

  sumEl.textContent = fmt(sum, 0) + '%';
  lrPosEl.textContent = fmt(lrPos, 2);
  lrNegEl.textContent = fmt(lrNeg, 2);

  const vars = { se: fmt(se, 0), sp: fmt(sp, 0), fpr: fmt(fpr, 0), sum: fmt(sum, 0), lrPos: fmt(lrPos, 2), lrNeg: fmt(lrNeg, 2) };

  // Classify by the likelihood ratios themselves (a 1-point change in Se+Sp can move LR+ a lot when Se is small)
  if (Math.abs(lrPos - 1) < 0.1 && Math.abs(lrNeg - 1) < 0.1) {
    boxEl.className = 'glass-card-subtle rounded-xl p-4 space-y-2 border border-amber-500/50';
    sumEl.className = 'text-base font-bold font-mono-num text-amber-300';
    textEl.innerHTML = t(`<strong class="text-amber-300">Sinal sem poder discriminativo (LR ≈ 1):</strong> O sinal aparece em <strong>{se}% de quem tem a doença</strong> e em <strong>{fpr}% de quem não tem</strong> (100% − {sp}%). Como a frequência é praticamente igual nos dois grupos, encontrar (ou não encontrar) esse sinal quase não muda a probabilidade da doença.`, vars);
  } else if (lrPos < 1) {
    boxEl.className = 'glass-card-subtle rounded-xl p-4 space-y-2 border border-rose-500/50';
    sumEl.className = 'text-base font-bold font-mono-num text-rose-400';
    textEl.innerHTML = t(`<strong class="text-rose-300">Se + Sp = {sum}% &lt; 100%:</strong> Nestes números, o sinal ocorre mais em quem <em>não</em> tem a doença ({fpr}%) do que em quem tem ({se}%), então <span class="font-mono-num">LR+ = {lrPos} &lt; 1</span>: matematicamente, a presença do sinal <strong>reduziria</strong> a probabilidade. <em class="text-slate-400">Cuidado: em estudos pequenos (como os de sinais meníngeos, com ~47 doentes), esse resultado costuma estar dentro da margem de erro. Isso significa "o sinal não ajudou", não "o sinal engana".</em>`, vars);
  } else {
    boxEl.className = 'glass-card-subtle rounded-xl p-4 space-y-2 border border-emerald-500/50';
    sumEl.className = 'text-base font-bold font-mono-num text-emerald-400';
    textEl.innerHTML = t(`<strong class="text-emerald-300">Sinal Informativo (Se + Sp = {sum}% &gt; 100%):</strong> O sinal ocorre em <strong>{se}% de quem tem a doença</strong> contra <strong>{fpr}% de quem não tem</strong>, gerando <span class="font-mono-num">LR+ = {lrPos}</span> (multiplica a chance da doença quando presente) e <span class="font-mono-num">LR− = {lrNeg}</span> (reduz a chance quando ausente).`, vars);
  }
}

function applyMcGeePreset(targetLR, se, sp) {
  state.simPresetId = 'custom';
  state.simSe = se;
  state.simSp = sp;
  state.simPretest = 50.0;
  document.getElementById('sim-preset-select').value = 'custom';
  syncSimSliders();
  setSimTestOutcome(targetLR < 1.0 ? 'negative' : 'positive');
  switchSection('simulador');
}

// ==========================================
// SECTION 2 INTERACTIVITY: BAYESIAN SIMULATOR & FAGAN NOMOGRAM
// ==========================================
function populatePresetDropdown() {
  const sel = document.getElementById('sim-preset-select');
  let html = '';
  CLINICAL_SIGNS_DB.forEach(item => {
    html += `<option value="${item.id}">${item.name} [Se ${fmt(item.se, item.se % 1 ? 1 : 0)}%, Sp ${fmt(item.sp, item.sp % 1 ? 1 : 0)}%]</option>`;
  });
  html += `<option value="custom">${t('⚙️ Personalizado (Ajuste Livre nos Sliders)')}</option>`;
  sel.innerHTML = html;
  sel.value = state.simPresetId;
}

function handlePresetSelect(presetId) {
  state.simPresetId = presetId;
  document.getElementById('sim-preset-select').value = presetId;
  const found = CLINICAL_SIGNS_DB.find(item => item.id === presetId);
  if (found) {
    state.simPretest = found.defaultPretest;
    state.simSe = found.se;
    state.simSp = found.sp;
    syncSimSliders();
  }
  updateSimulatorUI();
}

function setSimTestOutcome(outcome) {
  state.simOutcome = outcome;
  const btnPos = document.getElementById('btn-sim-pos');
  const btnNeg = document.getElementById('btn-sim-neg');
  if (outcome === 'positive') {
    btnPos.className = 'px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500 text-slate-950';
    btnNeg.className = 'px-2.5 py-1 rounded-md text-xs font-semibold text-slate-300 hover:text-white';
  } else {
    btnNeg.className = 'px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-500 text-slate-950';
    btnPos.className = 'px-2.5 py-1 rounded-md text-xs font-semibold text-slate-300 hover:text-white';
  }
  updateSimulatorUI();
}

function setQuickPretest(val) {
  state.simPretest = val;
  syncSimSliders();
  updateSimulatorUI();
}

// Read only the slider that moved, so values that a slider cannot represent exactly
// (e.g. a preset's Sp of 99,9%) are not silently overwritten.
function onSimSliderChange(which) {
  if (which === 'pre') {
    state.simPretest = sliderToPretest(parseFloat(document.getElementById('sim-pretest-slider').value));
  } else if (which === 'se') {
    state.simSe = parseFloat(document.getElementById('sim-se-slider').value);
  } else if (which === 'sp') {
    state.simSp = parseFloat(document.getElementById('sim-sp-slider').value);
  }
  // Changing only the pre-test probability keeps the chosen sign; changing Se/Sp makes it a custom test
  if (which !== 'pre') {
    state.simPresetId = 'custom';
    document.getElementById('sim-preset-select').value = 'custom';
  }
  updateSimulatorUI();
}

function updateSimulatorUI() {
  const pre = state.simPretest;
  const se = state.simSe;
  const sp = state.simSp;
  const fpr = 100 - sp;

  const lrPos = calcLRPos(se, sp);
  const lrNeg = calcLRNeg(se, sp);
  const postPos = calcPostTestProbFromLR(pre, lrPos);
  const postNeg = calcPostTestProbFromLR(pre, lrNeg);
  const npv = 100 - postNeg;

  // Update Banner
  const preset = CLINICAL_SIGNS_DB.find(x => x.id === state.simPresetId);
  const titleEl = document.getElementById('sim-sign-title');
  const badgeEl = document.getElementById('sim-sign-badge');
  const noteEl = document.getElementById('sim-sign-note');
  const citeEl = document.getElementById('sim-sign-citation');

  if (preset) {
    titleEl.textContent = preset.name;
    badgeEl.textContent = preset.categoryLabel;
    badgeEl.className = preset.category === 'useless'
      ? 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30'
      : (preset.category === 'romantic'
          ? 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30'
          : 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30');
    noteEl.innerHTML = preset.evidenceReality +
      (preset.dataNote ? `<span class="block mt-1.5 text-amber-200/90"><strong>${t('Nota sobre os dados:')}</strong> ${preset.dataNote}</span>` : '');
    citeEl.textContent = preset.citation;
  } else {
    titleEl.textContent = t('Simulação Personalizada');
    badgeEl.textContent = `Se ${fmt(se, 1)}% | Sp ${fmt(sp, 1)}%`;
    badgeEl.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/30';
    noteEl.textContent = t('Ajuste livremente a Probabilidade Pré-Teste, a Sensibilidade e a Especificidade para testar qualquer manobra semiológica ou exame complementar.');
    citeEl.textContent = t('Cálculo exato via Teorema de Bayes');
  }

  // Readouts
  document.getElementById('sim-pretest-readout').textContent = formatPct(pre);
  document.getElementById('sim-se-readout').textContent = fmt(se, 1) + '%';
  document.getElementById('sim-sp-readout').textContent = fmt(sp, 1) + '%';
  document.getElementById('sim-fpr-readout').textContent = fmt(fpr, 1) + '%';

  document.getElementById('sim-lrpos-val').textContent = fmt(lrPos, 2);
  document.getElementById('sim-lrneg-val').textContent = fmt(lrNeg, 2);

  // Utility chip
  const chipEl = document.getElementById('sim-lr-utility-chip');
  if (Math.abs(lrPos - 1.0) < 0.15 && Math.abs(lrNeg - 1.0) < 0.15) {
    chipEl.textContent = t('Pouco Útil (LR ≈ 1)');
    chipEl.className = 'px-2 py-0.5 rounded text-[11px] font-bold bg-rose-500/20 text-rose-300';
  } else if (lrPos >= 5 || lrNeg <= 0.2) {
    chipEl.textContent = t('Alta Utilidade Diagnóstica');
    chipEl.className = 'px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 text-emerald-300';
  } else {
    chipEl.textContent = t('Modificação Modesta');
    chipEl.className = 'px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/20 text-amber-300';
  }

  // Odds pipeline text
  const activeLR = state.simOutcome === 'positive' ? lrPos : lrNeg;
  const activePost = state.simOutcome === 'positive' ? postPos : postNeg;
  const preOdds = (pre / 100) / (1 - (pre / 100));
  const postOdds = preOdds * activeLR;
  const oneTo = preOdds > 0 ? Math.round(1 / preOdds) : 0; // 20% → 0.25 → 1 to 4
  document.getElementById('sim-odds-pipeline').innerHTML = `
    <div><strong>${state.simOutcome === 'positive' ? t('Equação via Odds (Sinal Presente):') : t('Equação via Odds (Sinal Ausente):')}</strong></div>
    <div class="text-slate-400 font-sans">${t('Odds = chance a favor ÷ chance contra. Ex.: 20% vira 20 ÷ 80 = 0,25 (“1 para 4”).')}</div>
    <div>${t('Odds Pré')} = ${formatPct(pre)} ÷ ${formatPct(100 - pre)} = <span class="text-sky-300">${fmt(preOdds, 4)}</span>${preOdds < 1 && oneTo > 1 ? ' ' + t('(≈ 1 para {n})', { n: formatInt(oneTo) }) : ''}</div>
    <div>${t('Odds Pós')} = ${fmt(preOdds, 4)} × LR (${fmt(activeLR, 2)}) = <span class="text-emerald-300">${fmt(postOdds, 4)}</span></div>
    <div>${t('Prob. Pós-Teste = Odds Pós ÷ (1 + Odds Pós)')} = <strong class="text-white">${formatPct(activePost)}</strong></div>
  `;

  // KPIs & Delta
  document.getElementById('sim-kpi-pre').textContent = formatPct(pre);
  document.getElementById('sim-kpi-post-pos').textContent = formatPct(postPos);
  document.getElementById('sim-kpi-fp-prob').textContent = t('Positivos que são alarme falso: {pct}', { pct: formatPct(100 - postPos) });
  document.getElementById('sim-kpi-post-neg').textContent = formatPct(postNeg);
  document.getElementById('sim-kpi-npv').textContent = t('VPN (negativos que estão corretos): {pct}', { pct: formatPct(npv) });

  const delta = activePost - pre;
  const deltaSign = delta >= 0 ? '+' : '';
  const deltaBadge = document.getElementById('sim-shift-delta-badge');
  deltaBadge.textContent = state.simOutcome === 'positive'
    ? t('Deslocamento (Positivo): {delta} pontos percentuais', { delta: deltaSign + fmt(delta, 1) })
    : t('Deslocamento (Negativo): {delta} pontos percentuais', { delta: deltaSign + fmt(delta, 1) });
  deltaBadge.className = Math.abs(delta) < 2
    ? 'px-2.5 py-1 rounded-full text-xs font-mono-num font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30'
    : (delta > 0
        ? 'px-2.5 py-1 rounded-full text-xs font-mono-num font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
        : 'px-2.5 py-1 rounded-full text-xs font-mono-num font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30');

  // Thermometer bar
  document.getElementById('bar-marker-pre').style.left = Math.min(99, Math.max(1, pre)) + '%';
  const barFill = document.getElementById('bar-fill-post');
  barFill.style.width = Math.min(100, Math.max(1, activePost)) + '%';
  barFill.className = state.simOutcome === 'positive'
    ? 'h-full bg-gradient-to-r from-sky-500/40 to-emerald-500/80 transition-all duration-300'
    : 'h-full bg-gradient-to-r from-sky-500/40 to-amber-500/80 transition-all duration-300';

  // Clinical verdict text
  const verdictEl = document.getElementById('sim-clinical-verdict');
  // A shift is "negligible" relative to where we started: 1.5 points absolute, or < 20% relative change for tiny pre-tests
  const vars = { pre: formatPct(pre), post: formatPct(activePost), notDiseased: formatPct(100 - postPos), delta: deltaSign + fmt(delta, 1) };
  const negligible = Math.abs(delta) < 1.5 && Math.abs(activeLR - 1) < 0.2;
  if (negligible) {
    verdictEl.innerHTML = state.simOutcome === 'positive'
      ? t(`<strong class="text-amber-300">Interpretação:</strong> Com o sinal presente, a probabilidade vai de <strong>{pre}</strong> para <strong>{post}</strong>. Na prática, esse achado não move a agulha diagnóstica, e confiar nele isoladamente é cair na armadilha da semiologia romantizada.`, vars)
      : t(`<strong class="text-amber-300">Interpretação:</strong> Com o sinal ausente, a probabilidade vai de <strong>{pre}</strong> para <strong>{post}</strong>. Na prática, esse achado não move a agulha diagnóstica, e confiar nele isoladamente é cair na armadilha da semiologia romantizada.`, vars);
  } else if (state.simOutcome === 'positive' && postPos < 25) {
    verdictEl.innerHTML = t(`<strong class="text-rose-300">Alerta de alarme falso:</strong> Mesmo com o resultado <strong>POSITIVO</strong>, a probabilidade da doença é de apenas <strong>{post}</strong>. Ou seja, <strong>{notDiseased}</strong> das pessoas com esse resultado <em>não</em> têm a doença, por causa da baixa probabilidade pré-teste.`, vars);
  } else {
    verdictEl.innerHTML = state.simOutcome === 'positive'
      ? t(`<strong class="text-emerald-300">Interpretação:</strong> O resultado positivo desloca a probabilidade de <strong>{pre}</strong> para <strong>{post}</strong> ({delta} pontos percentuais), mostrando como a evidência interage com a probabilidade pré-teste.`, vars)
      : t(`<strong class="text-emerald-300">Interpretação:</strong> O resultado negativo desloca a probabilidade de <strong>{pre}</strong> para <strong>{post}</strong> ({delta} pontos percentuais), mostrando como a evidência interage com a probabilidade pré-teste.`, vars);
  }

  // Render Fagan Nomogram SVG, natural-frequency grid, and Chart.js curve
  renderFaganNomogram(pre, lrPos, lrNeg, postPos, postNeg);
  renderNaturalFrequencyGrid(pre, se, sp, postPos, npv);
  renderBayesCurveChart(pre, lrPos, lrNeg, postPos, postNeg);
}

// SVG Fagan Nomogram Renderer
function renderFaganNomogram(prePct, lrPos, lrNeg, postPosPct, postNegPct) {
  const svg = document.getElementById('fagan-svg');
  if (!svg) return;

  const topY = 35;
  const botY = 305;
  const xPre = 110;
  const xLR = 300;
  const xPost = 490;

  // Log-odds scales (0,01% to 99,9%); see faganScales() in js/bayes.js
  const { probToYPre, probToYPost, lrToY } = faganScales(topY, botY);

  const probTicks = [0.01, 0.1, 0.5, 1, 2, 5, 10, 20, 30, 50, 70, 80, 90, 95, 99, 99.9];
  // Labels only on powers of 10 (the LR axis is half the scale of the outer axes, so intermediate labels would overlap); 2–5–0.5–0.2 get unlabelled ticks
  const lrTicks = [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
  const lrLabelled = new Set([0.001, 0.01, 0.1, 1, 10, 100, 1000]);

  let axesHtml = `
    <rect x="20" y="10" width="560" height="320" rx="12" fill="#020617" stroke="#1e293b" stroke-width="1"/>
    <text x="${xPre}" y="24" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="bold">${t('Pré-Teste (%)')}</text>
    <text x="${xLR}" y="24" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="bold">${t('Razão de Verossimilhança (LR)')}</text>
    <text x="${xPost}" y="24" text-anchor="middle" fill="#34d399" font-size="11" font-weight="bold">${t('Pós-Teste (%)')}</text>
    <line x1="${xPre}" y1="${topY}" x2="${xPre}" y2="${botY}" stroke="#475569" stroke-width="2"/>
    <line x1="${xLR}" y1="${lrToY(1000)}" x2="${xLR}" y2="${lrToY(0.001)}" stroke="#475569" stroke-width="2"/>
    <line x1="${xPost}" y1="${topY}" x2="${xPost}" y2="${botY}" stroke="#475569" stroke-width="2"/>
  `;

  probTicks.forEach(pt => {
    const y1 = probToYPre(pt);
    const y2 = probToYPost(pt);
    const label = fmt(pt, pt < 1 ? (pt < 0.1 ? 2 : 1) : (pt > 99 ? 1 : 0)) + '%';
    axesHtml += `
      <line x1="${xPre - 5}" y1="${y1}" x2="${xPre}" y2="${y1}" stroke="#64748b" stroke-width="1.2"/>
      <text x="${xPre - 9}" y="${y1 + 3.5}" text-anchor="end" fill="#94a3b8" font-size="9" font-family="monospace">${label}</text>
      <line x1="${xPost}" y1="${y2}" x2="${xPost + 5}" y2="${y2}" stroke="#64748b" stroke-width="1.2"/>
      <text x="${xPost + 9}" y="${y2 + 3.5}" text-anchor="start" fill="#94a3b8" font-size="9" font-family="monospace">${label}</text>
    `;
  });

  lrTicks.forEach(lt => {
    const yL = lrToY(lt);
    const isNeutral = lt === 1;
    if (!lrLabelled.has(lt)) {
      axesHtml += `<line x1="${xLR - 3}" y1="${yL}" x2="${xLR + 3}" y2="${yL}" stroke="#475569" stroke-width="1"/>`;
      return;
    }
    axesHtml += `
      <line x1="${xLR - 6}" y1="${yL}" x2="${xLR + 6}" y2="${yL}" stroke="${isNeutral ? '#f59e0b' : '#64748b'}" stroke-width="${isNeutral ? '2' : '1.2'}"/>
      <text x="${xLR + 9}" y="${yL + 3.5}" text-anchor="start" fill="${isNeutral ? '#fbbf24' : '#94a3b8'}" font-size="9" font-weight="${isNeutral ? 'bold' : 'normal'}" font-family="monospace">${fmt(lt, lt < 0.01 ? 3 : (lt < 0.1 ? 2 : (lt < 1 ? 1 : 0)))}</text>
    `;
  });

  // Active projection lines (the LR dot is the geometric midpoint, which equals lrToY(LR) when nothing is clamped)
  const yPreVal = probToYPre(prePct);
  const yPostPosVal = probToYPost(postPosPct);
  const yPostNegVal = probToYPost(postNegPct);
  const yLRPosVal = (yPreVal + yPostPosVal) / 2;
  const yLRNegVal = (yPreVal + yPostNegVal) / 2;

  const posOpacity = state.simOutcome === 'positive' ? '1.0' : '0.45';
  const negOpacity = state.simOutcome === 'negative' ? '1.0' : '0.45';
  const pillY = y => Math.min(305, Math.max(30, y - 10));

  axesHtml += `
    <line x1="${xPre}" y1="${yPreVal}" x2="${xPost}" y2="${yPostNegVal}" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="5,4" opacity="${negOpacity}"/>
    <circle cx="${xLR}" cy="${yLRNegVal}" r="4.5" fill="#f59e0b" opacity="${negOpacity}"/>
    <circle cx="${xPost}" cy="${yPostNegVal}" r="5.5" fill="#f59e0b" stroke="#020617" stroke-width="1.5" opacity="${negOpacity}"/>

    <line x1="${xPre}" y1="${yPreVal}" x2="${xPost}" y2="${yPostPosVal}" stroke="#10b981" stroke-width="2.8" opacity="${posOpacity}"/>
    <circle cx="${xLR}" cy="${yLRPosVal}" r="5" fill="#10b981" stroke="#020617" stroke-width="1.5" opacity="${posOpacity}"/>
    <circle cx="${xPost}" cy="${yPostPosVal}" r="6" fill="#10b981" stroke="#020617" stroke-width="1.5" opacity="${posOpacity}"/>

    <circle cx="${xPre}" cy="${yPreVal}" r="6.5" fill="#38bdf8" stroke="#020617" stroke-width="2"/>

    <rect x="${xPre - 72}" y="${pillY(yPreVal)}" width="62" height="19" rx="5" fill="#0ea5e9"/>
    <text x="${xPre - 41}" y="${pillY(yPreVal) + 13}" text-anchor="middle" fill="#020617" font-size="10" font-weight="bold" font-family="monospace">${formatPct(prePct)}</text>

    <rect x="${xPost + 12}" y="${pillY(yPostPosVal)}" width="66" height="19" rx="5" fill="#10b981" opacity="${posOpacity}"/>
    <text x="${xPost + 45}" y="${pillY(yPostPosVal) + 13}" text-anchor="middle" fill="#020617" font-size="10" font-weight="bold" font-family="monospace" opacity="${posOpacity}">${formatPct(postPosPct)}</text>

    <rect x="${xPost + 12}" y="${pillY(yPostNegVal) + (Math.abs(yPostNegVal - yPostPosVal) < 22 ? 22 : 0)}" width="66" height="19" rx="5" fill="#f59e0b" opacity="${negOpacity}"/>
    <text x="${xPost + 45}" y="${pillY(yPostNegVal) + (Math.abs(yPostNegVal - yPostPosVal) < 22 ? 22 : 0) + 13}" text-anchor="middle" fill="#020617" font-size="10" font-weight="bold" font-family="monospace" opacity="${negOpacity}">${formatPct(postNegPct)}</text>
  `;

  svg.innerHTML = axesHtml;
}

// Natural frequencies: choose a population large enough that the true positives are not lost to rounding
function renderNaturalFrequencyGrid(prePct, sePct, spPct, ppvPct, npvPct) {
  const { total, diseased, healthy, tp, fn, tn, fp } = naturalFrequencyCounts(prePct, sePct, spPct);

  document.getElementById('freq-pop-label').textContent = formatInt(total);
  document.getElementById('freq-tp').textContent = formatInt(tp);
  document.getElementById('freq-fp').textContent = formatInt(fp);
  document.getElementById('freq-fn').textContent = formatInt(fn);
  document.getElementById('freq-tn').textContent = formatInt(tn);

  // The 100-dot grid shows 100 people who received the ACTIVE result (positive or negative).
  const positive = state.simOutcome === 'positive';
  const shareTrue = positive ? ppvPct : npvPct; // % of those results that are correct
  const { trueDots, falseDots } = dotSplit(shareTrue);

  document.getElementById('patient-grid-caption').innerHTML = positive
    ? t(`Imagine <strong>100 pessoas com resultado POSITIVO</strong>: <span class="text-emerald-300">verdes têm a doença</span>, <span class="text-rose-300">vermelhas são alarme falso</span>.`) +
      (ppvPct < 1 && ppvPct > 0 ? ' ' + t('(O valor real é menos de 1 em 100; mostramos 1 ponto para ficar visível.)') : '')
    : t(`Imagine <strong>100 pessoas com resultado NEGATIVO</strong>: <span class="text-slate-300">cinzas realmente não têm a doença</span>, <span class="text-amber-300">amarelas têm a doença e o teste deixou passar</span>.`);

  const gridContainer = document.getElementById('patient-grid-container');
  gridContainer.setAttribute('aria-label', positive
    ? t('De 100 pessoas com resultado positivo, cerca de {right} têm a doença e {wrong} não têm.', { right: trueDots, wrong: falseDots })
    : t('De 100 pessoas com resultado negativo, cerca de {right} não têm a doença e {wrong} têm.', { right: trueDots, wrong: falseDots }));
  let dotsHtml = '';
  for (let i = 0; i < 100; i++) {
    let colorClass, label;
    if (positive) {
      if (i < trueDots) { colorClass = 'bg-emerald-400 shadow-sm shadow-emerald-400/50'; label = t('Verdadeiro-positivo (tem a doença)'); }
      else { colorClass = 'bg-rose-500 shadow-sm shadow-rose-500/50 rounded-sm'; label = t('Falso-positivo (não tem a doença)'); }
    } else {
      if (i < trueDots) { colorClass = 'bg-slate-600'; label = t('Verdadeiro-negativo (não tem a doença)'); }
      else { colorClass = 'bg-amber-400 rounded-sm'; label = t('Falso-negativo (tem a doença)'); }
    }
    dotsHtml += `<div class="patient-dot w-full aspect-square rounded-full ${colorClass}" title="${label}"></div>`;
  }
  gridContainer.innerHTML = dotsHtml;

  // Step-by-step Bayesian equation, computed from the SAME counts that are shown
  const ppvFromCounts = (tp + fp) > 0 ? 100 * tp / (tp + fp) : 0;
  const npvFromCounts = (tn + fn) > 0 ? 100 * tn / (tn + fn) : 0;
  const formulaBox = document.getElementById('formula-step-box');
  formulaBox.innerHTML = `
    <div class="text-sky-300 font-bold">${t('Passo a passo com frequências naturais (Gonzaga et al., 2024):')}</div>
    <div>• ${t('De {total} pessoas, {diseased} têm a doença ({pre}) e {healthy} não têm.', { total: formatInt(total), diseased: formatInt(diseased), pre: formatPct(prePct), healthy: formatInt(healthy) })}</div>
    <div>• ${t('Total de positivos = VP ({tp}) + FP ({fp})', { tp: formatInt(tp), fp: formatInt(fp) })} = <strong>${formatInt(tp + fp)}</strong></div>
    <div>• ${t('<strong>VPP = P(D+|T+)</strong> = VP ÷ (VP + FP)')} = ${formatInt(tp)} ÷ ${formatInt(tp + fp)} ≈ <strong class="text-emerald-300">${formatPct(ppvFromCounts)}</strong></div>
    <div>• ${t('<strong>VPN = P(D−|T−)</strong> = VN ÷ (VN + FN)')} = ${formatInt(tn)} ÷ ${formatInt(tn + fn)} ≈ <strong class="text-amber-300">${formatPct(npvFromCounts)}</strong></div>
    <div class="text-slate-400">${t('(Pequenas diferenças em relação ao cálculo exato, de {ppv} e {npv}, vêm do arredondamento para pessoas inteiras.)', { ppv: formatPct(ppvPct), npv: formatPct(npvPct) })}</div>
  `;
}

// Chart.js Continuous Bayesian Curve (linear x axis, current scenario highlighted)
function renderBayesCurveChart(activePre, lrPos, lrNeg, activePostPos, activePostNeg) {
  const ctx = document.getElementById('bayesCurveChart');
  if (!ctx || typeof Chart === 'undefined') return;

  const xs = [0, 0.1, 0.25, 0.5, 1, 2, 3, 5, 7.5];
  for (let p = 10; p <= 90; p += 5) xs.push(p);
  xs.push(92.5, 95, 97, 98, 99, 99.5, 99.9, 100);

  const posSeries = xs.map(p => ({ x: p, y: p === 0 || p === 100 ? p : calcPostTestProbFromLR(p, lrPos) }));
  const negSeries = xs.map(p => ({ x: p, y: p === 0 || p === 100 ? p : calcPostTestProbFromLR(p, lrNeg) }));
  const diagonal = [{ x: 0, y: 0 }, { x: 100, y: 100 }];
  const current = state.simOutcome === 'positive'
    ? [{ x: activePre, y: activePostPos }]
    : [{ x: activePre, y: activePostNeg }];

  const labelPos = t('Sinal Presente (LR+ = {lr})', { lr: fmt(lrPos, 2) });
  const labelNeg = t('Sinal Ausente (LR− = {lr})', { lr: fmt(lrNeg, 2) });

  if (bayesChartInstance) {
    bayesChartInstance.data.datasets[0].data = posSeries;
    bayesChartInstance.data.datasets[0].label = labelPos;
    bayesChartInstance.data.datasets[1].data = negSeries;
    bayesChartInstance.data.datasets[1].label = labelNeg;
    bayesChartInstance.data.datasets[3].data = current;
    bayesChartInstance.update();
    return;
  }

  bayesChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      datasets: [
        { label: labelPos, data: posSeries, borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.12)', borderWidth: 2.5, pointRadius: 0 },
        { label: labelNeg, data: negSeries, borderColor: '#f59e0b', backgroundColor: 'rgba(245, 158, 11, 0.08)', borderWidth: 2, borderDash: [5, 4], pointRadius: 0 },
        { label: t('Linha de Inutilidade (LR = 1)'), data: diagonal, borderColor: '#64748b', borderWidth: 1.5, borderDash: [3, 3], pointRadius: 0 },
        { label: t('Cenário atual'), data: current, type: 'scatter', borderColor: '#38bdf8', backgroundColor: '#38bdf8', pointRadius: 6, pointHoverRadius: 8 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      parsing: false,
      animation: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? false : undefined,
      plugins: {
        legend: { labels: { color: '#cbd5e1', font: { size: 11 } } },
        tooltip: {
          callbacks: {
            label: c => `${c.dataset.label}: ` + t('pré {pre} → pós {post}', { pre: formatPct(c.parsed.x), post: formatPct(c.parsed.y) })
          }
        }
      },
      scales: {
        x: {
          type: 'linear', min: 0, max: 100,
          title: { display: true, text: t('Probabilidade Pré-Teste (%)'), color: '#94a3b8', font: { size: 11 } },
          ticks: { color: '#94a3b8', font: { size: 10 }, stepSize: 10 },
          grid: { color: 'rgba(51, 65, 85, 0.3)' }
        },
        y: {
          min: 0, max: 100,
          title: { display: true, text: t('Probabilidade Pós-Teste (%)'), color: '#94a3b8', font: { size: 11 } },
          ticks: { color: '#94a3b8', font: { size: 10 } },
          grid: { color: 'rgba(51, 65, 85, 0.3)' }
        }
      }
    }
  });
}

// ==========================================
// SECTION 3 INTERACTIVITY: GALLERY OF ROMANTICISED SEMIOLOGY
// ==========================================
function filterGallery(category) {
  state.galleryFilter = category;
  const cats = ['all', 'useless', 'romantic', 'context'];
  cats.forEach(c => {
    const btn = document.getElementById('gal-filter-' + c);
    if (c === category) {
      btn.className = 'gal-filter-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-sky-500 text-slate-950';
    } else {
      btn.className = 'gal-filter-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 text-slate-300 border border-slate-700 hover:text-white';
    }
  });
  renderGallery();
}

function simulateFromGallery(signId) {
  document.getElementById('sim-preset-select').value = signId;
  handlePresetSelect(signId);
  switchSection('simulador');
}

// ==========================================
// CONFIDENCE-INTERVAL BARS (gallery)
// ==========================================
// Percent scale (Se/Sp): 0–100% linear. LR scale: log10 from 0.1 to 100, with a reference line at 1.
const LR_BAR_MIN = 0.1, LR_BAR_MAX = 100;
function lrToBarPct(lr) {
  const v = Math.min(LR_BAR_MAX, Math.max(LR_BAR_MIN, lr));
  return (Math.log10(v) - Math.log10(LR_BAR_MIN)) / (Math.log10(LR_BAR_MAX) - Math.log10(LR_BAR_MIN)) * 100;
}

function ciBarHTML(label, est, lo, hi, opts) {
  const isLR = opts.scale === 'lr';
  const pos = (v) => isLR ? lrToBarPct(v) : Math.min(100, Math.max(0, v));
  const fmtV = (v) => isLR ? fmt(v, v < 10 ? 1 : 0) : fmt(v, v < 10 && v % 1 ? 1 : 0) + '%';
  const left = pos(lo), right = pos(hi), dot = pos(est);
  const aria = t('{label}: estimativa {est}, intervalo de confiança de 95% de {lo} a {hi}', { label, est: fmtV(est), lo: fmtV(lo), hi: fmtV(hi) }) +
    (isLR && lo < 1 && hi > 1 ? '. ' + t('O intervalo inclui 1') : '');
  return `
    <div class="ci-row" role="img" aria-label="${aria}">
      <div class="flex justify-between text-[11px] text-slate-400"><span>${label}</span><span class="font-mono-num">${fmtV(lo)} – ${fmtV(hi)}</span></div>
      <div class="relative h-2.5 rounded-full bg-slate-800 mt-1">
        ${isLR ? `<div class="absolute top-[-3px] bottom-[-3px] w-px bg-slate-400" style="left:${lrToBarPct(1)}%" title="${t('LR = 1 (não muda nada)')}"></div>` : ''}
        <div class="absolute top-0 bottom-0 rounded-full ${opts.barClass}" style="left:${left}%;width:${Math.max(1, right - left)}%"></div>
        <div class="absolute top-1/2 w-2.5 h-2.5 -mt-[5px] -ml-[5px] rounded-full border-2 border-slate-950 ${opts.dotClass}" style="left:${dot}%"></div>
      </div>
      ${isLR ? `<div class="flex justify-between text-[11px] text-slate-400 font-mono-num mt-0.5"><span>${fmt(0.1, 1)}</span><span>1</span><span>10</span><span>100</span></div>` : ''}
    </div>`;
}

function signCIBlock(item, lrPos) {
  const ci = typeof SIGN_CI !== 'undefined' ? SIGN_CI[item.id] : null;
  if (!ci) return '';
  if (ci.kind === 'none') {
    return `
      <div class="p-2 rounded-lg bg-slate-950/60 border border-dashed border-slate-700 text-[11px] text-slate-400">
        <strong class="text-slate-300">${t('Intervalo de confiança: não disponível.')}</strong> ${ci.reason}
      </div>`;
  }
  const rows = [];
  const range = (key) => {
    const v = ci[key];
    if (!v) return null;
    return ci.kind === 'counts' ? wilsonCI(v[0], v[1]) : v;
  };
  const se = range('se'), sp = range('sp');
  if (se) rows.push(ciBarHTML(t('Sensibilidade'), item.se, se[0], se[1], { barClass: 'bg-sky-500/40', dotClass: 'bg-sky-300' }));
  if (sp) rows.push(ciBarHTML(t('Especificidade'), item.sp, sp[0], sp[1], { barClass: 'bg-indigo-500/40', dotClass: 'bg-indigo-300' }));
  if (ci.lrPos) rows.push(ciBarHTML(t('LR+ (escala log)'), lrPos, ci.lrPos[0], ci.lrPos[1], { scale: 'lr', barClass: 'bg-emerald-500/40', dotClass: 'bg-emerald-300' }));
  const countsText = ci.kind === 'counts'
    ? ' ' + t('Contagens usadas: Se {se}; Sp {sp}.', { se: ci.se.join('/'), sp: ci.sp.join('/') })
    : '';
  return `
    <div class="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 space-y-2">
      <div class="text-[11px] font-semibold text-slate-300">${t('Intervalo de confiança de 95%')} <span class="font-normal text-slate-400">(${ci.source})</span></div>
      ${rows.join('')}
      <p class="text-[11px] text-slate-400 leading-snug">${t('Quanto mais larga a barra, menos certeza temos do valor.')} ${ci.note}${countsText}</p>
    </div>`;
}

function renderGallery() {
  const container = document.getElementById('gallery-cards-grid');
  if (!container) return;

  const filtered = state.galleryFilter === 'all'
    ? CLINICAL_SIGNS_DB
    : CLINICAL_SIGNS_DB.filter(item => item.category === state.galleryFilter);

  let html = '';
  filtered.forEach(item => {
    const lrPos = calcLRPos(item.se, item.sp);
    const lrNeg = calcLRNeg(item.se, item.sp);
    const postPos = calcPostTestProbFromLR(item.defaultPretest, lrPos);
    const delta = postPos - item.defaultPretest;
    const deltaSign = delta >= 0 ? '+' : '';

    const badgeColor = item.category === 'useless'
      ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
      : (item.category === 'romantic'
          ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30');

    html += `
      <div class="glass-card-subtle rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-sky-500/40 transition-all">
        <div class="space-y-3">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span class="text-[11px] font-semibold uppercase tracking-wider text-sky-400">${item.condition}</span>
              <h2 class="text-base font-bold text-white mt-0.5">${item.name}</h2>
            </div>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border shrink-0 ${badgeColor}">
              ${item.categoryLabel}
            </span>
          </div>

          <!-- Metric Pills -->
          <div class="grid grid-cols-4 gap-2 text-center bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/80">
            <div>
              <div class="text-[11px] text-slate-400">${t('Sensibilidade')}</div>
              <div class="text-sm font-bold font-mono-num text-sky-300">${fmt(item.se, item.se % 1 ? 1 : 0)}%</div>
            </div>
            <div>
              <div class="text-[11px] text-slate-400">${t('Especificidade')}</div>
              <div class="text-sm font-bold font-mono-num text-indigo-300">${fmt(item.sp, item.sp % 1 ? 1 : 0)}%${item.dataNote ? `<span class="text-amber-300" title="${t('Valor com nota sobre os dados')}">*</span>` : ''}</div>
            </div>
            <div>
              <div class="text-[11px] text-slate-400">LR+</div>
              <div class="text-sm font-bold font-mono-num text-emerald-400">${fmt(lrPos, 2)}</div>
            </div>
            <div>
              <div class="text-[11px] text-slate-400">LR-</div>
              <div class="text-sm font-bold font-mono-num text-amber-400">${fmt(lrNeg, 2)}</div>
            </div>
          </div>

          ${signCIBlock(item, lrPos)}

          <div class="space-y-2 text-xs leading-relaxed">
            <div class="p-2.5 rounded-lg bg-slate-900/70 border-l-2 border-l-amber-400 text-slate-300">
              <strong class="text-amber-300">${t('O Mito Romantizado:')}</strong> ${item.historicalMyth}
            </div>
            <div class="p-2.5 rounded-lg bg-slate-900/70 border-l-2 border-l-sky-400 text-slate-200">
              <strong class="text-sky-300">${t('O Que a Evidência Mostra:')}</strong> ${item.evidenceReality}
            </div>
            ${item.dataNote ? `
            <div class="p-2 rounded-lg bg-amber-950/30 border border-amber-500/30 text-amber-100/90 text-[11px]">
              <strong>* ${t('Nota sobre os dados:')}</strong> ${item.dataNote}
            </div>` : ''}
            ${state.audienceMode === 'clinical' ? `
            <div class="p-2 rounded-lg bg-indigo-950/30 border border-indigo-500/20 text-indigo-200 text-[11px]">
              <strong>${t('Viés Cognitivo Associado:')}</strong> ${item.cognitiveBias}
            </div>` : ''}
          </div>
        </div>

        <div class="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
          <span class="text-[11px] font-mono-num text-slate-400 truncate" title="${item.citation}">
            ${item.citation}
          </span>
          <button type="button" onclick="simulateFromGallery('${item.id}')" class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-sky-500/20 hover:bg-sky-500 text-sky-300 hover:text-slate-950 border border-sky-500/30 transition-colors shrink-0">
            ${t('Simular no Fagan ({pre} → {post}) →', { pre: formatPct(item.defaultPretest), post: formatPct(postPos) })}
          </button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// ==========================================
// SECTION 4 INTERACTIVITY: SEQUENTIAL CLINICAL CASES
// ==========================================
function selectClinicalCase(index) {
  state.activeCaseIndex = index;
  state.activeCaseScenarioIndex = 0;
  state.activeCaseAppliedSteps = [];

  for (let i = 0; i < CLINICAL_CASES_DB.length; i++) {
    const btn = document.getElementById('case-btn-' + i);
    if (i === index) {
      btn.className = 'case-select-btn p-3.5 rounded-xl border text-left transition-all bg-sky-500/15 border-sky-500/40 text-white';
    } else {
      btn.className = 'case-select-btn p-3.5 rounded-xl border text-left transition-all bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700';
    }
  }

  renderClinicalCase();
}

function selectCaseScenario(scenarioIdx) {
  state.activeCaseScenarioIndex = scenarioIdx;
  state.activeCaseAppliedSteps = [];
  renderClinicalCase();
}

function toggleCaseStep(stepId) {
  const idx = state.activeCaseAppliedSteps.indexOf(stepId);
  if (idx >= 0) {
    state.activeCaseAppliedSteps.splice(idx, 1);
  } else {
    // Steps that share a "group" are alternative results of the same test: mutually exclusive
    const steps = CLINICAL_CASES_DB[state.activeCaseIndex].steps;
    const step = steps.find(st => st.id === stepId);
    if (step && step.group) {
      const sameGroup = steps.filter(st => st.group === step.group).map(st => st.id);
      state.activeCaseAppliedSteps = state.activeCaseAppliedSteps.filter(id => !sameGroup.includes(id));
    }
    state.activeCaseAppliedSteps.push(stepId);
  }
  renderClinicalCase();
}

function resetCaseSteps() {
  state.activeCaseAppliedSteps = [];
  renderClinicalCase();
}

function renderClinicalCase() {
  const workspace = document.getElementById('active-case-workspace');
  if (!workspace) return;

  const c = CLINICAL_CASES_DB[state.activeCaseIndex];
  const scIdx = c.scenarios[state.activeCaseScenarioIndex] ? state.activeCaseScenarioIndex : 0;
  const scenario = c.scenarios[scIdx];
  const stepLR = st => (st.lrByScenario ? st.lrByScenario[scIdx] : st.lr);
  const stepDetail = st => (st.detailByScenario ? st.detailByScenario[scIdx] : st.detail);

  // Compute sequential Bayesian probability (assumes conditional independence between findings)
  let currentProb = scenario.pretest;
  let combinedLR = 1.0;

  c.steps.forEach(st => {
    if (state.activeCaseAppliedSteps.includes(st.id)) {
      combinedLR *= stepLR(st);
      currentProb = calcPostTestProbFromLR(currentProb, stepLR(st));
    }
  });

  // Scenario selector buttons
  let scenarioBtnsHtml = '';
  if (c.scenarios.length > 1) {
    scenarioBtnsHtml = `<div class="space-y-1.5">
      <div class="text-xs font-semibold text-slate-300">${t('Escolha o Contexto Pré-Teste (Prevalência / Suspeita):')}</div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        ${c.scenarios.map((sc, sIdx) => `
          <button type="button" onclick="selectCaseScenario(${sIdx})" class="p-3 rounded-xl border text-left text-xs transition-all ${sIdx === state.activeCaseScenarioIndex ? 'bg-sky-500/20 border-sky-400 text-white font-semibold' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'}">
            <div>${sc.label}</div>
            <div class="text-[11px] text-slate-400 font-normal mt-0.5">${sc.description}</div>
          </button>
        `).join('')}
      </div>
    </div>`;
  } else {
    scenarioBtnsHtml = `<div class="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300">
      <strong class="text-sky-300">${scenario.label}:</strong> ${scenario.description}
    </div>`;
  }

  // Steps checklist
  const stepsHtml = c.steps.map(st => {
    const isApplied = state.activeCaseAppliedSteps.includes(st.id);
    return `
      <div class="p-4 rounded-xl border transition-all ${isApplied ? 'bg-emerald-950/30 border-emerald-500/50' : 'bg-slate-900/80 border-slate-800'} space-y-2">
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="text-sm font-bold text-white">${st.name}</div>
            <div class="text-xs font-mono-num text-slate-400">${stepDetail(st)}</div>
          </div>
          <button type="button" onclick="toggleCaseStep('${st.id}')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${isApplied ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700'}">
            ${isApplied ? t('✓ Aplicado (Remover)') : t('+ Aplicar Achado')}
          </button>
        </div>
        ${isApplied ? `<p class="text-xs text-emerald-200 bg-slate-950/80 p-3 rounded-lg border border-emerald-500/30 leading-relaxed">${st.explanation}</p>` : ''}
      </div>
    `;
  }).join('');

  // Decision zone interpretation
  let zoneLabel = t('Zona Intermediária (Testar / Continuar Investigando)');
  let zoneColor = 'text-amber-300 bg-amber-500/15 border-amber-500/30';
  if (currentProb < c.testThreshold) {
    zoneLabel = t('Abaixo do Limiar de Teste (Não Testar, Não Tratar)');
    zoneColor = 'text-sky-300 bg-sky-500/15 border-sky-500/30';
  } else if (currentProb >= c.treatThreshold) {
    zoneLabel = t('Acima do Limiar de Tratamento');
    zoneColor = 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30';
  }

  workspace.innerHTML = `
    <div class="lg:col-span-7 glass-card-subtle rounded-2xl p-5 space-y-4">
      <div class="space-y-1">
        <div class="text-xs font-mono-num text-sky-400">${c.source}</div>
        <h2 class="text-lg font-bold text-white">${c.title}</h2>
        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${c.patientSummary}</p>
      </div>

      ${scenarioBtnsHtml}

      <div class="space-y-2.5 pt-2">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold uppercase tracking-wider text-slate-300">${t('Clique para Adicionar/Remover Sinais ou Exames:')}</span>
          <button type="button" onclick="resetCaseSteps()" class="text-xs text-slate-400 hover:text-white underline">${t('Resetar passos')}</button>
        </div>
        ${stepsHtml}
      </div>
      ${c.caveat ? `<p class="text-[11px] text-slate-400 leading-relaxed p-3 rounded-lg bg-slate-950/70 border border-slate-800">${c.caveat}</p>` : ''}
      ${c.lesson ? `<div class="text-xs text-emerald-100 leading-relaxed p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/30"><strong class="text-emerald-300">${t('Lição de stewardship:')}</strong> ${c.lesson}</div>` : ''}
    </div>

    <div class="lg:col-span-5 glass-card-subtle rounded-2xl p-5 space-y-5">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-bold uppercase tracking-wider text-white">${t('Painel de Decisão de Pauker &amp; Kassirer')}</h3>
        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${zoneColor}">${zoneLabel}</span>
      </div>

      <div class="grid grid-cols-3 gap-2.5 text-center">
        <div class="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div class="text-[11px] text-slate-400">${t('Pré-Teste Inicial')}</div>
          <div class="text-lg font-extrabold font-mono-num text-sky-400 mt-0.5">${formatPct(scenario.pretest)}</div>
        </div>
        <div class="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div class="text-[11px] text-slate-400">${t('LR Combinada')}</div>
          <div class="text-lg font-extrabold font-mono-num text-indigo-300 mt-0.5">${fmt(combinedLR, 2)}</div>
        </div>
        <div class="p-3 rounded-xl bg-slate-900 border border-emerald-500/30">
          <div class="text-[11px] text-emerald-300">${t('Pós-Teste Atual')}</div>
          <div class="text-lg font-extrabold font-mono-num text-emerald-400 mt-0.5">${formatPct(currentProb)}</div>
        </div>
      </div>

      <!-- Threshold Gauge -->
      <div class="space-y-2">
        <div class="flex justify-between text-[11px] text-slate-400 font-mono-num">
          <span>0%</span>
          <span>${t('Limiar Teste ({pct}%)*', { pct: c.testThreshold })}</span>
          <span>${t('Limiar Tratamento ({pct}%)*', { pct: c.treatThreshold })}</span>
          <span>100%</span>
        </div>
        <div class="relative h-8 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden">
          <div class="absolute inset-y-0 left-0 bg-sky-950/50 border-r border-sky-500/50" style="width: ${c.testThreshold}%;"></div>
          <div class="absolute inset-y-0 right-0 bg-emerald-950/50 border-l border-emerald-500/50" style="width: ${100 - c.treatThreshold}%;"></div>
          <div class="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300" style="width: ${Math.min(100, Math.max(1, currentProb))}%;"></div>
        </div>
        <p class="text-[11px] text-slate-400">${t('* Limiares ilustrativos. Na prática dependem dos riscos e benefícios do teste e do tratamento (Pauker &amp; Kassirer, 1980).')}</p>
      </div>

      <div class="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2 text-xs text-slate-300 leading-relaxed">
        <div class="font-bold text-white">${t('Lição Clínica do Caso:')}</div>
        <p>
          ${state.activeCaseAppliedSteps.length === 0
            ? t('Clique em <strong>"+ Aplicar Achado"</strong> ao lado para observar como a probabilidade se comporta após adicionar o sinal físico ou resultado laboratorial.')
            : t(`Com os achados selecionados (LR combinada = <span class="font-mono-num text-sky-300">{lr}</span>), a probabilidade foi de <strong>{pre}</strong> para <strong>{post}</strong>.`, { lr: fmt(combinedLR, 2), pre: formatPct(scenario.pretest), post: formatPct(currentProb) })}
        </p>
      </div>
    </div>
  `;
}

// ==========================================
// ELITE SIGNS (HIGH LR+ & HIGH KAPPA vs LOW PRE-TEST)

let activeEliteIndex = 0;
let activeElitePretest = 0.1;

function selectEliteSign(idx) {
  activeEliteIndex = idx;
  const b0 = document.getElementById('btn-elite-sign-0');
  const b1 = document.getElementById('btn-elite-sign-1');
  if (idx === 0) {
    b0.className = 'p-4 rounded-xl border text-left transition-all bg-emerald-500/15 border-emerald-400 text-white';
    b1.className = 'p-4 rounded-xl border text-left transition-all bg-slate-900/80 border-slate-700 text-slate-300 hover:border-slate-600';
  } else {
    b1.className = 'p-4 rounded-xl border text-left transition-all bg-sky-500/15 border-sky-400 text-white';
    b0.className = 'p-4 rounded-xl border text-left transition-all bg-slate-900/80 border-slate-700 text-slate-300 hover:border-slate-600';
  }
  updateEliteCardUI();
}

function setElitePretest(preVal) {
  activeElitePretest = preVal;
  const vals = [0.1, 0.5, 2.6, 30];
  vals.forEach(v => {
    const btn = document.getElementById('btn-elite-pre-' + v);
    if (!btn) return;
    if (Math.abs(v - preVal) < 0.01) {
      btn.className = 'px-3 py-2 rounded-lg text-xs font-semibold bg-sky-500 text-slate-950';
    } else {
      btn.className = 'px-3 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-slate-300 border border-slate-700 hover:text-white';
    }
  });
  updateEliteCardUI();
}

function updateEliteCardUI() {
  const sign = ELITE_SIGNS[activeEliteIndex];
  const post = calcPostTestProbFromLR(activeElitePretest, sign.lrPos);
  const fpRate = 100 - post;

  document.getElementById('elite-pretest-label').textContent = t('Pré-Teste: {pct}', { pct: formatPct(activeElitePretest) });
  document.getElementById('elite-result-header').textContent = `${sign.name} (LR+ = ${fmt(sign.lrPos, 1)} | κ = ${fmt(sign.kappa, 2)})`;
  document.getElementById('elite-post-readout').textContent = formatPct(post);
  document.getElementById('elite-fp-readout').textContent = formatPct(fpRate);

  const verdictEl = document.getElementById('elite-verdict-text');
  const vars = { lr: fmt(sign.lrPos, 1), kappa: fmt(sign.kappa, 2), pre: formatPct(activeElitePretest), post: formatPct(post), fp: formatPct(fpRate) };
  if (post < 25) {
    verdictEl.innerHTML = t(`<strong class="text-amber-300">Por que não fecha o diagnóstico?</strong> Mesmo com um sinal altamente reprodutível (<span class="font-mono-num">κ = {kappa}</span>) e <span class="font-mono-num">LR+ = {lr}</span>, partir de um pré-teste de <strong>{pre}</strong> leva a uma probabilidade pós-teste de apenas <strong>{post}</strong>. Ainda há <strong>{fp}</strong> de chance de o paciente <em>não</em> ter a doença.`, vars);
  } else {
    verdictEl.innerHTML = t(`<strong class="text-emerald-300">O Poder do Contexto Clínico:</strong> Quando o mesmo sinal (<span class="font-mono-num">LR+ = {lr}</span>, <span class="font-mono-num">κ = {kappa}</span>) é pesquisado num paciente com história compatível (pré-teste de <strong>{pre}</strong>), a probabilidade pós-teste sobe para <strong>{post}</strong>.`, vars);
  }
}

function openEliteInSimulator() {
  const sign = ELITE_SIGNS[activeEliteIndex];
  state.simPresetId = sign.id;
  state.simPretest = activeElitePretest;
  state.simSe = sign.se;
  state.simSp = sign.sp;
  document.getElementById('sim-preset-select').value = sign.id;
  syncSimSliders();
  setSimTestOutcome('positive');
  switchSection('simulador');
}

// ==========================================
// AUTOMATED GUIDED LECTURE / WALKTHROUGH ENGINE
// ==========================================
const WALKTHROUGH_STEPS = [
  {
    stepNum: 1,
    shortLabel: '1. O Mito',
    title: 'Passo 1: Por que nada é patognomônico na Medicina?',
    narration: 'Bem-vindo à aula guiada! Na medicina tradicional, aprendemos a decorar sinais físicos como se fossem "patognomônicos" (sinal presente = doença garantida). Porém, o diagnóstico médico nunca é binário: ele é um processo contínuo de atualização de probabilidades governado pela Regra de Bayes.',
    takeaway: 'Conceito-chave: Todo sinal, sintoma ou exame apenas modifica uma probabilidade pré-teste em uma probabilidade pós-teste.',
    actionDesc: 'Abriu a Seção 1 (O Mito do Patognomônico) e destacou os 3 pilares da Medicina Baseada em Evidências.',
    runAction: () => {
      switchSection('mito');
      highlightElement('section-mito');
    }
  },
  {
    stepNum: 2,
    shortLabel: '2. Prob. Reversa',
    title: 'Passo 2: A Confusão entre Sensibilidade e Valor Preditivo',
    narration: 'Por que tantos médicos superestimam exames positivos? Como explicam Gonzaga, Bacchi & Souza (2024), confundimos o caminho dedutivo — a chance de quem já tem a doença apresentar o sinal, P(T+|D+) — com o caminho indutivo reverso — a chance de quem tem o sinal realmente estar doente, P(D+|T+).',
    takeaway: 'Conceito-chave: Sensibilidade de 96% NÃO significa 96% de chance de estar doente quando o exame dá positivo!',
    actionDesc: 'Alternou automaticamente o comparador para "Caminho Indutivo (Probabilidade Reversa)".',
    runAction: () => {
      switchSection('mito');
      selectReasoningPath('inductive');
      highlightElement('reasoning-path-detail');
    }
  },
  {
    stepNum: 3,
    shortLabel: '3. Soma 100%',
    title: 'Passo 3: A Armadilha da "Alta Especificidade" (Se + Sp = 100%)',
    narration: 'O exemplo clássico, lembrado em "Romanticised semiology" (de Alencar, da Silva & Borin, BMJ EBM), é o Sinal de Brudzinski na meningite. Numa coorte de pronto-socorro (Nakao et al., 2014), ele teve 98% de especificidade, o que parece ótimo, mas sensibilidade de apenas 2%. Ou seja, apareceu em ~2% de quem tinha meningite e em ~2% de quem não tinha (LR ≈ 1).',
    takeaway: 'Conceito-chave: Quando Sensibilidade + Especificidade = 100%, LR+ = LR− = 1: o sinal ocorre na mesma proporção com e sem a doença, e não muda a probabilidade.',
    actionDesc: 'Ajustou os sliders para o Sinal de Brudzinski (Se 2% + Sp 98% = 100% → LR+ = 1,00).',
    runAction: () => {
      switchSection('mito');
      setTrapPreset(2, 98);
      highlightElement('trap-result-box');
    }
  },
  {
    stepNum: 4,
    shortLabel: '4. Ruído ou Sinal?',
    title: 'Passo 4: Quando Se + Sp < 100%, Cuidado com a Margem de Erro',
    narration: 'Na mesma coorte, a Rigidez de Nuca teve Se 13% e Sp 80% (soma 93%), o que dá LR+ ≈ 0,65. Pela matemática, o sinal "diminuiria" a chance de meningite. Mas 13% correspondem a ~6 de 47 pacientes, e o intervalo de confiança do LR+ (≈ 0,3 a 1,4) inclui o 1. A leitura honesta é: nessa população, o sinal não ajudou. Ler ruído estatístico como se fosse um efeito real é outro erro de raciocínio.',
    takeaway: 'Conceito-chave: Toda Se, Sp e LR é uma estimativa com incerteza. Estudos pequenos pedem conclusões modestas.',
    actionDesc: 'Ajustou os sliders para Rigidez de Nuca (Se 13%, Sp 80% → Soma 93% → LR+ ≈ 0,65; IC 95% ≈ 0,3–1,4).',
    runAction: () => {
      switchSection('mito');
      setTrapPreset(13, 80);
      highlightElement('trap-result-box');
    }
  },
  {
    stepNum: 5,
    shortLabel: '5. Alto LR+ e Kappa',
    title: 'Passo 5: E um Sinal Excelente (Altíssimo LR+ e Alto Kappa) em Pré-Teste Baixa?',
    narration: 'E se usarmos os melhores sinais do exame físico, como a Expansão Torácica Assimétrica (LR+ = 44,1, Kappa = 0,85) ou o Refluxo Abdominojugular (LR+ = 8,0, Kappa = 0,92)? Veja no painel: num pré-teste ilustrativo muito baixo (0,1%), mesmo um LR+ de 44,1 leva a apenas ~4,2%; cerca de 96 em cada 100 positivos seriam alarme falso. Em adultos com tosse aguda (pré-teste ~2,6%), o mesmo sinal leva a ~54%.',
    takeaway: 'Conceito-chave: LR alto e Kappa alto não bastam: o resultado final depende de onde você parte (a probabilidade pré-teste).',
    actionDesc: 'Selecionou Expansão Torácica Assimétrica (LR+ = 44,1, κ = 0,85) com Pré-Teste de 0,1% → Pós-Teste = 4,23%.',
    runAction: () => {
      switchSection('mito');
      selectEliteSign(0);
      setElitePretest(0.1);
      highlightElement('high-lr-kappa-card');
    }
  },
  {
    stepNum: 6,
    shortLabel: '6. Nomograma Fagan',
    title: 'Passo 6: Visualizando no Nomograma de Fagan e em Frequências Naturais',
    narration: 'Agora entramos no Laboratório Bayesiano. Carregamos o Refluxo Abdominojugular positivo (LR+ = 8,0, κ = 0,92) num cenário ilustrativo sem suspeita clínica (pré-teste 0,5%). No Nomograma de Fagan, a linha verde sobe de 0,5% para apenas ~3,9%. Nas frequências naturais, de 10.000 pessoas testadas, ~36 positivos são verdadeiros e ~895 são alarmes falsos: cerca de 25 alarmes falsos para cada doente encontrado.',
    takeaway: 'Conceito-chave: A árvore de frequências naturais mostra visualmente por que os falsos-positivos dominam quando a prevalência é baixa.',
    actionDesc: 'Abriu o Simulador Bayesiano com Refluxo Abdominojugular (LR+ 8,0, κ = 0,92) e Pré-Teste de 0,5%.',
    runAction: () => {
      state.simPresetId = 'refluxo_abdominojugular';
      document.getElementById('sim-preset-select').value = 'refluxo_abdominojugular';
      handlePresetSelect('refluxo_abdominojugular');
      switchSection('simulador');
      // This step talks about Fagan AND natural frequencies: show both (not saved as the learner's preference)
      simView.mode = 'all';
      applySimView();
      highlightElement('fagan-svg');
    }
  },
  {
    stepNum: 7,
    shortLabel: '7. Catálogo (14 Sinais)',
    title: 'Passo 7: Explorando a Galeria da Semiologia Romantizada',
    narration: 'Nesta galeria reunimos 14 sinais e testes: desde epônimos históricos supervalorizados (Sinal de Cullen presente em ~1% ou menos dos casos, Tríade de Beck completa ausente em todos os 153 pacientes com derrame de um estudo, Sinal de Homans com LR+ ≈ 1,6) até sinais de alta precisão que dependem do contexto. Os cards marcam com * os valores que são suposições didáticas.',
    takeaway: 'Conceito-chave: Substituir o dogma histórico pelas Razões de Verossimilhança e pelo Kappa interobservador protege o paciente.',
    actionDesc: 'Abriu a Seção 3 (Catálogo de 14 Sinais Clínicos) exibindo métricas reais e vieses cognitivos.',
    runAction: () => {
      switchSection('galeria');
      filterGallery('all');
      highlightElement('gallery-cards-grid');
    }
  },
  {
    stepNum: 8,
    shortLabel: '8. Casos & Overdiagnosis',
    title: 'Passo 8: A Lição Final — Raciocínio Clínico e Diagnostic Stewardship',
    narration: 'Por fim, veja nos Casos Clínicos o exemplo do FAN (Se 96%, Sp 86%) no Lúpus (Gonzaga et al., 2024): pedido como rastreio (pré-teste 0,05%), um FAN positivo tem 99,7% de chance de ser Falso-Positivo! Já em uma paciente com quadro clínico compatível (pré-teste 30%), o mesmo FAN positivo eleva a probabilidade para 74,6%. O valor do exame nasce da qualidade do raciocínio pré-teste!',
    takeaway: 'Aula concluída! Agora explore livremente os simuladores e teste suas próprias hipóteses.',
    actionDesc: 'Abriu a Seção 4 (Casos Clínicos) no Caso 1 (Dilema do FAN no Lúpus) e aplicou o resultado positivo.',
    runAction: () => {
      switchSection('casos');
      selectClinicalCase(0);
      selectCaseScenario(1);
      toggleCaseStep('step_ana_pos');
      highlightElement('active-case-workspace');
    }
  }
];

let wtActive = false;
let wtPaused = false;
let wtCurrentStepIdx = 0;
let wtIntervalMs = 35000;
const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let wtTimerId = null;

function clearWalkthroughHighlights() {
  document.querySelectorAll('.walkthrough-highlight').forEach(el => {
    el.classList.remove('walkthrough-highlight');
  });
}

function highlightElement(elId) {
  clearWalkthroughHighlights();
  const el = document.getElementById(elId);
  revealSimPanelFor(el);
  if (el) {
    el.classList.add('walkthrough-highlight');
    el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
  }
}

function renderWalkthroughStepDots() {
  const container = document.getElementById('wt-step-dots');
  if (!container) return;
  container.innerHTML = WALKTHROUGH_STEPS.map((st, idx) => {
    const isCurrent = idx === wtCurrentStepIdx;
    const isDone = idx < wtCurrentStepIdx;
    const cls = isCurrent
      ? 'px-2.5 py-1 rounded-lg text-[11px] font-bold bg-sky-400 text-slate-950 shrink-0'
      : (isDone
          ? 'px-2.5 py-1 rounded-lg text-[11px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0'
          : 'px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-900 text-slate-400 border border-slate-800 hover:text-white shrink-0');
    return `<button type="button" onclick="goToWalkthroughStep(${idx})" class="${cls}">${st.shortLabel}</button>`;
  }).join('');
}

function renderWalkthroughText() {
  const idx = wtCurrentStepIdx;
  const step = WALKTHROUGH_STEPS[idx];
  document.getElementById('wt-step-badge').textContent = t('AULA {n} / {total}', { n: step.stepNum, total: WALKTHROUGH_STEPS.length });
  document.getElementById('wt-step-title').textContent = step.title;
  document.getElementById('wt-step-narration').textContent = step.narration;
  document.getElementById('wt-step-takeaway').textContent = step.takeaway;
  document.getElementById('wt-step-action-desc').textContent = step.actionDesc;

  const pct = ((idx + 1) / WALKTHROUGH_STEPS.length) * 100;
  document.getElementById('wt-progress-fill').style.width = pct + '%';

  renderWalkthroughStepDots();
  updateWalkthroughPauseUI();
}

function applyWalkthroughStep(idx) {
  wtCurrentStepIdx = idx;
  renderWalkthroughText();
  WALKTHROUGH_STEPS[idx].runAction();
}

function scheduleNextWalkthroughTick() {
  if (wtTimerId) {
    clearInterval(wtTimerId);
    wtTimerId = null;
  }
  if (!wtActive || wtPaused) return;

  wtTimerId = setInterval(() => {
    if (wtCurrentStepIdx < WALKTHROUGH_STEPS.length - 1) {
      applyWalkthroughStep(wtCurrentStepIdx + 1);
    } else {
      // Completed all 8 steps -> pause on step 8 so the user can read the conclusion
      wtPaused = true;
      updateWalkthroughPauseUI();
      clearInterval(wtTimerId);
      wtTimerId = null;
    }
  }, wtIntervalMs);
}

// The lecture starts in MANUAL mode (the learner advances with "Próximo");
// automatic advance is opt-in via the play button.
function startWalkthrough() {
  wtActive = true;
  wtPaused = true;
  const player = document.getElementById('walkthrough-player');
  player.classList.remove('hidden');
  updateWalkthroughPauseUI();
  applyWalkthroughStep(0);
  scheduleNextWalkthroughTick();
}

function stopWalkthrough() {
  wtActive = false;
  wtPaused = false;
  if (wtTimerId) {
    clearInterval(wtTimerId);
    wtTimerId = null;
  }
  clearWalkthroughHighlights();
  document.getElementById('walkthrough-player').classList.add('hidden');
}

function togglePauseWalkthrough() {
  wtPaused = !wtPaused;
  updateWalkthroughPauseUI();
  if (wtPaused) {
    if (wtTimerId) {
      clearInterval(wtTimerId);
      wtTimerId = null;
    }
  } else {
    if (wtCurrentStepIdx >= WALKTHROUGH_STEPS.length - 1) {
      applyWalkthroughStep(0);
    }
    scheduleNextWalkthroughTick();
  }
}

function updateWalkthroughPauseUI() {
  const btn = document.getElementById('wt-pause-btn');
  const dot = document.getElementById('wt-live-dot');
  const lbl = document.getElementById('wt-status-label');
  if (wtPaused) {
    btn.textContent = t('▶ Avançar Automaticamente');
    btn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-400 hover:bg-emerald-300 text-slate-950';
    dot.className = 'w-2 h-2 rounded-full bg-amber-400 inline-block';
    lbl.textContent = wtCurrentStepIdx >= WALKTHROUGH_STEPS.length - 1
      ? t('Aula Concluída ({n}/{total})', { n: WALKTHROUGH_STEPS.length, total: WALKTHROUGH_STEPS.length })
      : t('Modo Manual: use "Próximo" no seu ritmo');
  } else {
    btn.textContent = t('⏸ Pausar');
    btn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950';
    dot.className = 'w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block';
    lbl.textContent = t('Avanço automático ligado');
  }
}

function nextWalkthroughStep() {
  const nextIdx = (wtCurrentStepIdx + 1) % WALKTHROUGH_STEPS.length;
  applyWalkthroughStep(nextIdx);
  scheduleNextWalkthroughTick();
}

function prevWalkthroughStep() {
  const prevIdx = (wtCurrentStepIdx - 1 + WALKTHROUGH_STEPS.length) % WALKTHROUGH_STEPS.length;
  applyWalkthroughStep(prevIdx);
  scheduleNextWalkthroughTick();
}

function goToWalkthroughStep(idx) {
  applyWalkthroughStep(idx);
  scheduleNextWalkthroughTick();
}

function changeWalkthroughSpeed(msStr) {
  wtIntervalMs = parseInt(msStr, 10) || 35000;
  scheduleNextWalkthroughTick();
}

// ==========================================
// SECTION 0: COMECE AQUI (story, 2x2 table, flash challenge, quizzes)
// ==========================================
function goToSection(sectionId) {
  switchSection(sectionId);
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
}

// ---- Shared icon array (1.000 people, 40 x 25) ----
const ICON_LABELS = {
  dog: {
    sick: 'Leva algo proibido', well: 'Inocente',
    tp: 'Leva algo e o cão sentou', fn: 'Leva algo e escapou (cão não sentou)',
    fp: 'Inocente, mas o cão sentou (alarme falso)', tn: 'Inocente e o cão não sentou'
  },
  med: {
    sick: 'Tem a doença', well: 'Não tem a doença',
    tp: 'Tem a doença, exame positivo', fn: 'Tem a doença, exame negativo (escapou)',
    fp: 'Não tem, mas exame positivo (alarme falso)', tn: 'Não tem, exame negativo'
  }
};

function iconShapeSvg(kind, cx, cy, dim) {
  const op = dim ? ' opacity="0.13"' : '';
  switch (kind) {
    case 'sick':
    case 'tp': return `<circle cx="${cx}" cy="${cy}" r="3.6" fill="#fb7185"${op}/>`;
    case 'fn': return `<circle cx="${cx}" cy="${cy}" r="3" fill="none" stroke="#fb7185" stroke-width="1.4"${op}/>`;
    case 'fp': return `<rect x="${cx - 3.4}" y="${cy - 3.4}" width="6.8" height="6.8" rx="0.8" fill="#fbbf24"${op}/>`;
    default: return `<circle cx="${cx}" cy="${cy}" r="2" fill="#64748b"${op}/>`;
  }
}

function legendSwatch(kind) {
  const svg = iconShapeSvg(kind, 6, 6, false);
  return `<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" class="inline-block align-middle mr-1">${svg}</svg>`;
}

// counts: {tp, fn, fp, tn}; mode: 'pre' (only who has it) | 'sens' (has it, found or not) | 'full'
function renderIconArray(svgId, legendId, counts, mode, highlight, ctxKey) {
  const svg = document.getElementById(svgId);
  if (!svg) return;
  const labels = ICON_LABELS[ctxKey] || ICON_LABELS.med;
  const cols = 40, cell = 10;
  const mapKind = (k) => {
    if (mode === 'pre') return (k === 'tp' || k === 'fn') ? 'sick' : 'well';
    if (mode === 'sens') return (k === 'tp' || k === 'fn') ? k : 'well';
    return k;
  };
  let i = 0;
  let html = '';
  [['tp', counts.tp], ['fn', counts.fn], ['fp', counts.fp], ['tn', counts.tn]].forEach(([k, n]) => {
    const kind = mapKind(k);
    const dim = Array.isArray(highlight) && !highlight.includes(k);
    for (let j = 0; j < n; j++) {
      const cx = (i % cols) * cell + 5;
      const cy = Math.floor(i / cols) * cell + 5;
      html += iconShapeSvg(kind, cx, cy, dim);
      i++;
    }
  });
  svg.innerHTML = html;

  // Legend + accessible description
  const kindsShown = mode === 'pre' ? ['sick', 'well'] : (mode === 'sens' ? ['tp', 'fn', 'well'] : ['tp', 'fn', 'fp', 'tn']);
  const kindCount = {
    sick: counts.tp + counts.fn, well: counts.fp + counts.tn,
    tp: counts.tp, fn: counts.fn, fp: counts.fp, tn: counts.tn
  };
  if (mode === 'sens') kindCount.well = counts.fp + counts.tn;
  const parts = kindsShown.map(k => `${labels[k]}: ${formatInt(kindCount[k])}`);
  svg.setAttribute('aria-label', t('Grade com 1.000 pessoas.') + ` ${parts.join('; ')}.` + (Array.isArray(highlight) ? ' ' + t('Os grupos selecionados aparecem destacados.') : ''));
  const legend = document.getElementById(legendId);
  if (legend) {
    legend.innerHTML = kindsShown.map(k => `<span>${legendSwatch(k)}${labels[k]} <strong class="font-mono-num text-white">${formatInt(kindCount[k])}</strong></span>`).join('');
  }
}

// ---- Part 1: story stepper ----
const storyState = { step: 0, maxReached: 0, guess: null };

function storyGuessComment(g) {
  if (g === null) return '';
  const diff = g - 27;
  let txt = t(`Seu chute foi <strong class="text-amber-300">{g}%</strong>.`, { g }) + ' ';
  if (Math.abs(diff) <= 7) txt += t('Muito perto! Poucas pessoas acertam isso de primeira.');
  else if (diff > 0) txt += t('Você superestimou em {n} pontos. É um erro muito comum: a intuição se prende ao "90% de acerto" do cão e esquece os 980 inocentes.', { n: Math.abs(diff) });
  else txt += t('Você subestimou em {n} pontos. Lembre que o cão é bom: dos 20 culpados ele encontra 18.', { n: Math.abs(diff) });
  return `<p class="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs">${txt}</p>`;
}

function getStorySteps() {
  return [
    {
      title: t('1.000 passageiros'),
      counts: STORY_COUNTS_ALL, mode: 'pre', highlight: null,
      text: t(`<p>Num aeroporto, <strong>1.000 passageiros</strong> passam pela fiscalização num dia. Pela experiência dos fiscais, cerca de <strong>2%</strong> levam algo proibido: são <strong class="text-rose-300">20 pessoas</strong> (pontos vermelhos). As outras <strong>980</strong> são inocentes (pontos cinza).</p>
             <p class="text-slate-400 text-xs">Guarde esse número: 20 em 1.000. É a proporção <em>antes</em> de qualquer teste.</p>`)
    },
    {
      title: t('O cão é bom...'),
      counts: STORY_COUNTS_ALL, mode: 'sens', highlight: null,
      text: t(`<p>Um cão treinado cheira todo mundo. Dos 20 que levam algo, ele senta ao lado de <strong class="text-rose-300">18</strong>. Só 2 escapam (círculos vazados).</p>
             <p>Ou seja, ele encontra <strong>9 em cada 10 culpados (90%)</strong>.</p>`)
    },
    {
      title: t('...mas também se engana'),
      counts: STORY_COUNTS_ALL, mode: 'full', highlight: null,
      text: t(`<p>Às vezes o cão senta ao lado de quem não leva nada (um cheiro parecido, uma distração). Isso acontece com <strong>5% dos inocentes</strong>.</p>
             <p>Parece pouco, mas 5% de 980 são <strong class="text-amber-300">49 pessoas</strong> (quadrados amarelos). Os outros 931 inocentes passam sem problema: o cão deixa em paz <strong>95 de cada 100 inocentes</strong>.</p>`)
    },
    {
      title: t('Sua vez: chute antes de ver'),
      counts: STORY_COUNTS_ALL, mode: 'full', highlight: null, guess: true,
      text: t(`<p>O cão acabou de sentar ao lado de um passageiro.</p>
             <p>Ele encontra 90% dos culpados e só se engana com 5% dos inocentes. <strong>Qual a chance de essa pessoa realmente levar algo proibido?</strong></p>
             <p class="text-slate-400 text-xs">Use a intuição, sem fazer conta. Depois de confirmar, o próximo passo mostra a resposta.</p>`)
    },
    {
      title: t('A resposta: cerca de 27%'),
      counts: STORY_COUNTS_ALL, mode: 'full', highlight: ['tp', 'fp'],
      text: t(`<p>O cão sentou ao lado de 18 + 49 = <strong>67 pessoas</strong> (destacadas). Dessas, só <strong class="text-rose-300">18</strong> levam algo.</p>
             <p class="font-mono-num text-base text-white">18 ÷ 67 ≈ 27%</p>
             {guessComment}
             <p>Por que tão pouco? Porque os inocentes são muitos: 5% de 980 (49 alarmes falsos) é <em>mais</em> que 90% de 20 (18 culpados). Esquecer a proporção inicial é um erro tão comum que tem nome: <strong>negligência da taxa-base</strong>.</p>`, { guessComment: storyGuessComment(storyState.guess) })
    },
    {
      title: t('Mesmo cão, outro grupo'),
      counts: STORY_COUNTS_SUSPECTS, mode: 'full', highlight: ['tp', 'fp'],
      text: t(`<p>Agora o cão só cheira passageiros que vieram de uma denúncia. Nesse grupo, <strong>30%</strong> levam algo (300 de 1.000).</p>
             <p>O cão é o mesmo: senta ao lado de 270 dos 300 culpados e de 35 dos 700 inocentes. Quando ele senta:</p>
             <p class="font-mono-num text-base text-white">270 ÷ (270 + 35) ≈ 89%</p>
             <p>O cão não mudou. Mudou <strong>quem foi testado</strong>. O mesmo resultado vale coisas diferentes em grupos diferentes.</p>`)
    },
    {
      title: t('Agora, os nomes técnicos'),
      counts: STORY_COUNTS_ALL, mode: 'full', highlight: null,
      text: t(`<p>Troque <em>passageiro</em> por <strong>paciente</strong>, <em>cão</em> por <strong>exame</strong> (ou sinal do exame físico) e <em>levar algo proibido</em> por <strong>ter a doença</strong>:</p>
             <ul class="list-disc list-inside space-y-1 text-xs">
               <li>2% (ou 30%) antes do cão → <strong class="text-sky-300">probabilidade pré-teste</strong> (ou prevalência)</li>
               <li>90% dos culpados encontrados → <strong class="text-emerald-300">sensibilidade</strong></li>
               <li>95% dos inocentes deixados em paz → <strong class="text-indigo-300">especificidade</strong></li>
               <li>27% (ou 89%) quando o cão senta → <strong class="text-rose-300">valor preditivo positivo (VPP)</strong>, ou probabilidade pós-teste</li>
             </ul>
             <p>Sensibilidade pergunta: <em>"de quem TEM, quantos o teste acha?"</em>. VPP pergunta: <em>"de quem deu POSITIVO, quantos têm?"</em>. São perguntas diferentes, com respostas diferentes.</p>`)
    }
  ];
}

function renderStory() {
  const steps = getStorySteps();
  const s = steps[storyState.step];
  document.getElementById('story-step-badge').textContent = t('Passo {n} / {total}', { n: storyState.step + 1, total: steps.length });
  document.getElementById('story-title').textContent = s.title;
  document.getElementById('story-text').innerHTML = s.text;
  renderIconArray('story-icons', 'story-legend', s.counts, s.mode, s.highlight, 'dog');

  const guessBox = document.getElementById('story-guess');
  guessBox.classList.toggle('hidden', !s.guess);
  if (s.guess && storyState.guess !== null) {
    document.getElementById('story-guess-slider').value = storyState.guess;
    document.getElementById('story-guess-value').textContent = storyState.guess + '%';
  }

  const prev = document.getElementById('story-prev');
  const next = document.getElementById('story-next');
  prev.disabled = storyState.step === 0;
  const needsGuess = s.guess && storyState.guess === null;
  next.disabled = storyState.step === steps.length - 1 || needsGuess;
  next.textContent = needsGuess ? t('Chute primeiro ↑') : t('Próximo →');

  const dots = document.getElementById('story-dots');
  dots.innerHTML = steps.map((st, idx) => {
    const reachable = idx <= storyState.maxReached;
    const active = idx === storyState.step;
    const cls = active ? 'bg-emerald-400 w-5' : (reachable ? 'bg-slate-500 hover:bg-slate-400 w-2.5' : 'bg-slate-800 w-2.5');
    return `<button type="button" class="h-2.5 rounded-full transition-all ${cls}" ${reachable ? '' : 'disabled'} aria-label="${t('Ir para o passo {n}: {title}', { n: idx + 1, title: st.title })}" aria-current="${active ? 'step' : 'false'}" onclick="storyJump(${idx})"></button>`;
  }).join('');
}

function storyGo(delta) {
  const total = getStorySteps().length;
  const target = Math.min(total - 1, Math.max(0, storyState.step + delta));
  if (delta > 0 && getStorySteps()[storyState.step].guess && storyState.guess === null) return;
  storyState.step = target;
  storyState.maxReached = Math.max(storyState.maxReached, target);
  renderStory();
}

function storyJump(idx) {
  if (idx > storyState.maxReached) return;
  storyState.step = idx;
  renderStory();
}

function submitStoryGuess() {
  storyState.guess = parseInt(document.getElementById('story-guess-slider').value, 10);
  storyGo(1);
}

// ---- Part 2: interactive 2x2 table ----
const T2_CONTEXT = {
  dog: {
    pos: 'Levam algo', neg: 'Inocentes', tpos: 'Cão sentou', tneg: 'Cão não sentou',
    tp: 'levam algo e o cão sentou', fp: 'são inocentes, mas o cão sentou', fn: 'levam algo e escaparam', tn: 'são inocentes e o cão não sentou',
    have: 'levam algo', question: 'o cão sentou'
  },
  med: {
    pos: 'Têm a doença', neg: 'Não têm a doença', tpos: 'Exame positivo', tneg: 'Exame negativo',
    tp: 'têm a doença e o exame deu positivo', fp: 'não têm a doença, mas o exame deu positivo', fn: 'têm a doença, mas o exame deu negativo', tn: 'não têm a doença e o exame deu negativo',
    have: 'têm a doença', question: 'o exame deu positivo'
  }
};
const t2State = { prev: 2, se: 90, sp: 95, ctx: 'dog', preset: 'cao', group: 'all' };

function getTable2x2Counts() {
  return table2x2Counts(t2State.prev, t2State.se, t2State.sp);
}

function applyTable2x2Preset(id) {
  const p = T2_PRESETS[id];
  if (!p) return;
  Object.assign(t2State, { prev: p.prev, se: p.se, sp: p.sp, ctx: p.ctx, preset: id, group: 'all' });
  document.getElementById('t2-prev').value = p.prev;
  document.getElementById('t2-se').value = p.se;
  document.getElementById('t2-sp').value = p.sp;
  renderTable2x2();
}

function onTable2x2Slider() {
  t2State.prev = parseInt(document.getElementById('t2-prev').value, 10);
  t2State.se = parseInt(document.getElementById('t2-se').value, 10);
  t2State.sp = parseInt(document.getElementById('t2-sp').value, 10);
  t2State.preset = null;
  renderTable2x2();
}

function selectTable2x2Group(group) {
  t2State.group = group;
  renderTable2x2();
}

function pctOf(num, den) {
  return den > 0 ? formatPct(100 * num / den) : '—';
}

function renderTable2x2() {
  const c = getTable2x2Counts();
  const ctx = T2_CONTEXT[t2State.ctx];
  const colPos = c.tp + c.fn, colNeg = c.fp + c.tn, rowPos = c.tp + c.fp, rowNeg = c.fn + c.tn;

  document.getElementById('t2-prev-val').textContent = t2State.prev + '%';
  document.getElementById('t2-se-val').textContent = t2State.se + '%';
  document.getElementById('t2-sp-val').textContent = t2State.sp + '%';

  document.getElementById('t2-h-pos').textContent = ctx.pos;
  document.getElementById('t2-h-neg').textContent = ctx.neg;
  document.getElementById('t2-h-tpos').textContent = ctx.tpos;
  document.getElementById('t2-h-tneg').textContent = ctx.tneg;
  document.getElementById('t2-tot-colpos').textContent = t('total {n}', { n: formatInt(colPos) });
  document.getElementById('t2-tot-colneg').textContent = t('total {n}', { n: formatInt(colNeg) });
  document.getElementById('t2-tot-rowpos').textContent = t('total {n}', { n: formatInt(rowPos) });
  document.getElementById('t2-tot-rowneg').textContent = t('total {n}', { n: formatInt(rowNeg) });
  ['tp', 'fp', 'fn', 'tn'].forEach(k => {
    document.getElementById('t2-' + k).textContent = formatInt(c[k]);
    document.getElementById('t2-' + k + '-txt').textContent = ctx[k];
  });

  // Preset buttons
  document.querySelectorAll('.t2-preset').forEach(btn => {
    const active = btn.dataset.preset === t2State.preset;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.classList.toggle('bg-sky-500/20', active);
    btn.classList.toggle('text-sky-200', active);
    btn.classList.toggle('border-sky-500/50', active);
    btn.classList.toggle('bg-slate-900', !active);
    btn.classList.toggle('text-slate-300', !active);
    btn.classList.toggle('border-slate-700', !active);
  });

  // Group buttons
  document.querySelectorAll('.t2-btn').forEach(btn => {
    const active = btn.dataset.group === t2State.group;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.classList.toggle('ring-2', active);
    btn.classList.toggle('ring-sky-400', active);
  });

  const groupKeys = {
    'col-pos': ['tp', 'fn'], 'col-neg': ['fp', 'tn'], 'row-pos': ['tp', 'fp'], 'row-neg': ['fn', 'tn'],
    tp: ['tp'], fp: ['fp'], fn: ['fn'], tn: ['tn']
  };
  renderIconArray('t2-icons', 't2-legend', c, 'full', groupKeys[t2State.group] || null, t2State.ctx);

  const n = (v) => `<strong class="font-mono-num text-white">${formatInt(v)}</strong>`;
  const vars = {
    pos: ctx.pos, neg: ctx.neg, tpos: ctx.tpos, tneg: ctx.tneg, have: ctx.have, question: ctx.question,
    dTp: ctx.tp, dFp: ctx.fp, dFn: ctx.fn, dTn: ctx.tn,
    tp: formatInt(c.tp), fp: formatInt(c.fp), tn: formatInt(c.tn),
    colPos: formatInt(colPos), colNeg: formatInt(colNeg), rowPos: formatInt(rowPos), rowNeg: formatInt(rowNeg),
    bTp: n(c.tp), bFp: n(c.fp), bFn: n(c.fn), bTn: n(c.tn),
    bColPos: n(colPos), bColNeg: n(colNeg), bRowPos: n(rowPos), bRowNeg: n(rowNeg),
    se: pctOf(c.tp, colPos), sp: pctOf(c.tn, colNeg), ppv: pctOf(c.tp, rowPos), npv: pctOf(c.tn, rowNeg)
  };
  const explain = {
    all: t(`Clique numa caixa ou num total. Sugestão: comece pela linha <strong class="text-amber-300">"{tpos}"</strong>, que responde à pergunta que mais importa na prática.`, vars),
    'col-pos': t(`<strong class="text-rose-300">Coluna "{pos}"</strong>: são {bColPos} pessoas. O teste acerta {bTp} delas.<br><span class="font-mono-num">Sensibilidade = {tp} ÷ {colPos} ≈ {se}</span><br>Pergunta que responde: <em>"de quem TEM, quantos o teste encontra?"</em>`, vars),
    'col-neg': t(`<strong>Coluna "{neg}"</strong>: são {bColNeg} pessoas. O teste deixa em paz {bTn} delas.<br><span class="font-mono-num">Especificidade = {tn} ÷ {colNeg} ≈ {sp}</span><br>Pergunta que responde: <em>"de quem NÃO tem, quantos o teste deixa em paz?"</em>`, vars),
    'row-pos': t(`<strong class="text-amber-300">Linha "{tpos}"</strong>: são {bRowPos} pessoas, mas só {bTp} {have}.<br><span class="font-mono-num">VPP = {tp} ÷ {rowPos} ≈ {ppv}</span><br>Pergunta que responde: <em>"{question}; qual a chance de ser verdade?"</em> Repare que os {fp} alarmes falsos entram no denominador. Mude o primeiro slider e veja o VPP mudar sem que o teste mude.`, vars),
    'row-neg': t(`<strong>Linha "{tneg}"</strong>: são {bRowNeg} pessoas; {bTn} realmente estão livres.<br><span class="font-mono-num">VPN = {tn} ÷ {rowNeg} ≈ {npv}</span><br>Pergunta que responde: <em>"deu negativo; qual a chance de estar realmente livre?"</em>`, vars),
    tp: t(`{bTp} pessoas {dTp}: os acertos que todo mundo lembra.`, vars),
    fp: t(`{bFp} pessoas {dFp}: alarmes falsos. Quando o grupo "{neg}" é grande, até uma especificidade alta gera muitos alarmes falsos.`, vars),
    fn: t(`{bFn} pessoas {dFn}. É o que a sensibilidade mede: quanto menor ela, mais gente escapa.`, vars),
    tn: t(`{bTn} pessoas {dTn}. É o que a especificidade mede.`, vars)
  };
  document.getElementById('t2-explain').innerHTML = explain[t2State.group] || explain.all;
}

// ---- Part 3: flash challenge ----
const chState = { fmt: 'freq', cur: null, answered: false, history: [] };

function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function newChallengeRound() {
  let cur;
  do {
    const prev = pickRandom(CH_PREVS), se = pickRandom(CH_SES), sp = pickRandom(CH_SPS);
    const d = 100 * prev; // of 10.000 (all counts are whole numbers for these values)
    const tp = d * se / 100;
    const nd = 10000 - d;
    const fp = nd * (100 - sp) / 100;
    cur = { prev, se, sp, d, tp, nd, fp, ppv: 100 * tp / (tp + fp) };
  } while (chState.cur && cur.prev === chState.cur.prev && cur.se === chState.cur.se && cur.sp === chState.cur.sp);
  chState.cur = cur;
  chState.answered = false;
  document.getElementById('ch-guess').value = 50;
  document.getElementById('ch-guess-val').textContent = '50%';
  document.getElementById('ch-submit').disabled = false;
  renderChallengeResult();
  renderChallengePrompt();
}

function setChallengeFormat(fmt) {
  chState.fmt = fmt;
  ['freq', 'pct'].forEach(f => {
    const btn = document.getElementById('ch-fmt-' + f);
    const active = f === fmt;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.className = 'px-3 py-1.5 rounded-lg text-xs font-medium transition-all ' + (active ? 'bg-amber-400 text-slate-950 shadow' : 'text-slate-300 hover:text-white');
  });
  renderChallengePrompt();
}

function renderChallengePrompt() {
  const c = chState.cur;
  if (!c) return;
  const b = (v) => `<strong class="font-mono-num text-amber-300">${v}</strong>`;
  let html;
  if (chState.fmt === 'freq') {
    html = t('Imagine {total} pessoas. {bD} delas têm a doença. Dessas {d}, {tp} dão positivo no exame. Das {nd} que não têm a doença, {fp} também dão positivo.', {
      total: b(formatInt(10000)), bD: b(formatInt(c.d)), d: formatInt(c.d), tp: b(formatInt(c.tp)), nd: formatInt(c.nd), fp: b(formatInt(c.fp))
    });
  } else {
    html = t('A doença atinge {prev} das pessoas. Se a pessoa tem a doença, o exame dá positivo em {se} das vezes. Se não tem, o exame dá positivo (alarme falso) em {fpr} das vezes.', {
      prev: b(c.prev + '%'), se: b(c.se + '%'), fpr: b((100 - c.sp) + '%')
    });
  }
  html += '<br><br>' + t('Uma pessoa deu positivo. <strong>Qual a chance de ela ter a doença?</strong>');
  document.getElementById('ch-prompt').innerHTML = html;
}

function submitChallengeGuess() {
  const c = chState.cur;
  if (!c || chState.answered) return;
  const guess = parseInt(document.getElementById('ch-guess').value, 10);
  const diff = guess - c.ppv;
  chState.answered = true;
  chState.guess = guess;
  chState.history.push({ fmt: chState.fmt, err: Math.abs(diff), over: diff > 5 });
  document.getElementById('ch-submit').disabled = true;
  renderChallengeResult();
  renderChallengeStats();
}

function renderChallengeResult() {
  const c = chState.cur;
  const box = document.getElementById('ch-result');
  if (!chState.answered) { box.innerHTML = t('A resposta aparece aqui depois do seu chute.'); return; }
  const guess = chState.guess;
  const ans = c.ppv;
  const diff = guess - ans;
  const vars = { se: c.se, prev: c.prev, nd: formatInt(c.nd), tp: formatInt(c.tp), fp: formatInt(c.fp), pos: formatInt(c.tp + c.fp) };

  let verdict;
  if (Math.abs(diff) <= 5) verdict = `<span class="text-emerald-300 font-bold">${t('Na mosca (ou quase)!')}</span>`;
  else if (Math.abs(diff) <= 15) verdict = `<span class="text-sky-300 font-bold">${t('Perto.')}</span>`;
  else verdict = `<span class="text-rose-300 font-bold">${t('Longe, mas é assim que se aprende.')}</span>`;

  let why = '';
  if (diff > 5) {
    why = t('Você superestimou. É um erro muito comum: a intuição se prende ao "{se}% de acerto" e esquece que as {nd} pessoas sem a doença geram {fp} alarmes falsos.', vars);
  } else if (diff < -5) {
    why = t('Você subestimou. Aqui a doença não é tão rara ({prev}%), então boa parte dos positivos é verdadeira.', vars);
  }

  box.innerHTML = `
    <div class="space-y-2">
      <div>${verdict} ${t('Seu chute:')} <strong class="font-mono-num text-amber-300">${guess}%</strong> · ${t('Resposta:')} <strong class="font-mono-num text-emerald-300">${formatPct(ans)}</strong></div>
      <div class="font-mono-num text-slate-200">${t('Em 10.000 pessoas: {tp} positivos verdadeiros + {fp} alarmes falsos = {pos} positivos.', vars)}<br>${formatInt(c.tp)} ÷ ${formatInt(c.tp + c.fp)} ≈ ${formatPct(ans)}</div>
      ${why ? `<div class="text-slate-300">${why}</div>` : ''}
    </div>`;
}

function renderChallengeStats() {
  const h = chState.history;
  if (!h.length) { document.getElementById('ch-stats').textContent = ''; return; }
  const mean = (arr) => arr.reduce((a, x) => a + x.err, 0) / arr.length;
  const freq = h.filter(x => x.fmt === 'freq'), pct = h.filter(x => x.fmt === 'pct');
  const over = h.filter(x => x.over).length;
  let txt = t('Rodadas: {n} · erro médio: {err} pontos · superestimou em {over} de {n}.', { n: h.length, err: fmt(mean(h), 0), over });
  if (freq.length && pct.length) {
    const r = (n) => (n === 1 ? t('1 rodada') : t('{n} rodadas', { n }));
    txt += ' ' + t('Erro médio com pessoas: {freq} ({freqRounds}) · com porcentagens: {pct} ({pctRounds}). Com poucas rodadas, a diferença pode ser só sorte.', {
      freq: fmt(mean(freq), 0), freqRounds: r(freq.length), pct: fmt(mean(pct), 0), pctRounds: r(pct.length)
    });
  }
  document.getElementById('ch-stats').textContent = txt;
}



const quizState = {};

function renderQuiz(containerId, scoreId, questions) {
  if (!quizState[containerId]) {
    quizState[containerId] = { questions, answers: questions.map(() => ({ first: null, chosen: null })) };
  }
  const qs = quizState[containerId];
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = questions.map((item, qi) => {
    const ans = qs.answers[qi];
    const opts = item.options.map((o, oi) => {
      const chosen = ans.chosen === oi;
      // Reveal the right option only once the student has found it (so a wrong pick can be retried)
      const solved = ans.chosen !== null && !!item.options[ans.chosen].ok;
      let cls = 'border-slate-700 bg-slate-900/70 hover:bg-slate-800 text-slate-200';
      if (solved && o.ok) cls = 'border-emerald-400/70 bg-emerald-500/10 text-emerald-100';
      if (chosen && !o.ok) cls = 'border-rose-400/70 bg-rose-500/10 text-rose-100';
      const mark = solved && o.ok ? '✓ ' : (chosen && !o.ok ? '✗ ' : '');
      return `<button type="button" aria-pressed="${chosen ? 'true' : 'false'}" onclick="answerQuiz('${containerId}', '${scoreId}', ${qi}, ${oi})" class="w-full text-left px-3 py-2 rounded-lg border text-xs sm:text-sm transition-colors ${cls}"><span class="font-bold">${String.fromCharCode(65 + oi)})</span> ${mark}${o.t}</button>`;
    }).join('');
    let feedback = '';
    if (ans.chosen !== null) {
      const o = item.options[ans.chosen];
      feedback = `<div class="p-3 rounded-lg text-xs leading-relaxed ${o.ok ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-100' : 'bg-rose-500/10 border border-rose-500/30 text-rose-100'}" role="status">${o.ok ? `<strong>${t('Correto.')}</strong> ` : `<strong>${t('Ainda não.')}</strong> `}${o.fb}${o.ok ? '' : ` <em class="text-slate-300">${t('Tente outra alternativa.')}</em>`}</div>`;
    }
    return `<fieldset class="glass-card-subtle rounded-xl p-4 space-y-2"><legend class="sr-only">${t('Questão {n}', { n: qi + 1 })}</legend><p class="text-sm font-semibold text-white"><span class="text-sky-300 font-mono-num">${qi + 1}.</span> ${item.q}</p><div class="grid grid-cols-1 gap-1.5">${opts}</div>${feedback}</fieldset>`;
  }).join('');

  const firstTries = qs.answers.filter(a => a.first !== null);
  const correctFirst = firstTries.filter(a => a.first).length;
  const scoreEl = document.getElementById(scoreId);
  if (scoreEl) {
    scoreEl.textContent = firstTries.length
      ? t('Acertos de primeira: {right} de {answered} respondidas (total: {total}).', { right: correctFirst, answered: firstTries.length, total: questions.length })
      : '';
  }
}

function answerQuiz(containerId, scoreId, qi, oi) {
  const questions = quizState[containerId].questions;
  const ans = quizState[containerId].answers[qi];
  ans.chosen = oi;
  if (ans.first === null) ans.first = !!questions[qi].options[oi].ok;
  renderQuiz(containerId, scoreId, questions);
}

// ==========================================
// GLOSSARY: card in Section 0 + hover/focus/tap explanations across the site
// ==========================================
function renderGlossaryCard() {
  const dl = document.getElementById('glossary-list');
  if (!dl) return;
  dl.innerHTML = GLOSSARY.map(g => `
    <div class="glass-card-subtle rounded-xl p-3" id="gloss-${g.id}"><dt class="font-bold ${g.color}">${g.term}</dt><dd class="text-slate-300 mt-1">${g.def}</dd></div>`).join('');
}

// One alternation of every pattern, longest first, so "probabilidade pré-teste" wins over "pré-teste".
// Whole-word matching with Unicode lookarounds (\b does not understand accented letters).
// Rebuilt when the language changes: English has its own patterns (GLOSSARY_PATTERNS_EN in js/en.js).
let glossMatchers = [];
let glossRegex = null;
function buildGlossMatchers() {
  glossMatchers = [];
  GLOSSARY.forEach(g => {
    const patterns = i18n.lang === 'en' ? GLOSSARY_PATTERNS_EN[g.id] : g.patterns;
    patterns.forEach(src => glossMatchers.push({ id: g.id, src, upper: src === src.toUpperCase() }));
  });
  glossMatchers.sort((a, b) => b.src.length - a.src.length);
  glossRegex = new RegExp(
    '(?<![\\p{L}\\p{N}])(?:' + glossMatchers.map(m => `(${m.src})`).join('|') + ')(?![\\p{L}\\p{N}])', 'giu');
}
const GLOSS_BY_ID = Object.fromEntries(GLOSSARY.map(g => [g.id, g]));
const GLOSS_TEXT_PARENTS = 'p, li, dd';
const GLOSS_SKIP = 'button, a, label, select, option, textarea, svg, h1, h2, h3, h4, dt, code, .font-mono-num, .gloss-term, #glossary-card, [data-no-gloss], #term-tooltip';

// Find the first glossary match in `text` whose term is not already used in this section.
function findGlossMatch(text, used) {
  glossRegex.lastIndex = 0;
  let m;
  while ((m = glossRegex.exec(text)) !== null) {
    const idx = m.slice(1).findIndex(g => g !== undefined);
    const matcher = glossMatchers[idx];
    // all-uppercase patterns (VPP, IC, LR) only count when written in uppercase
    if (matcher.upper && m[0] !== m[0].toUpperCase()) continue;
    if (!used.has(matcher.id)) return { index: m.index, text: m[0], id: matcher.id };
  }
  return null;
}

// Wrap the first occurrence of each term per section (tab). Safe to call repeatedly:
// terms already wrapped in a section are counted as used.
function annotateGlossaryTerms(root) {
  const sections = root ? [root] : document.querySelectorAll('section[id^="section-"]');
  sections.forEach(section => {
    const used = new Set([...section.querySelectorAll('.gloss-term')].map(el => el.dataset.term));
    const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (!parent.closest(GLOSS_TEXT_PARENTS) || parent.closest(GLOSS_SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      let current = node;
      let match;
      while (current && (match = findGlossMatch(current.nodeValue, used))) {
        const after = current.splitText(match.index);
        const rest = after.splitText(match.text.length);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'gloss-term';
        btn.dataset.term = match.id;
        btn.setAttribute('aria-describedby', 'term-tooltip');
        btn.textContent = match.text;
        after.replaceWith(btn);
        used.add(match.id);
        current = rest;
      }
    });
  });
}

const termTip = { el: null, anchor: null, pinned: false, hideTimer: null };

function showTermTooltip(anchor, pinned) {
  const tip = termTip.el;
  const g = GLOSS_BY_ID[anchor.dataset.term];
  if (!tip || !g) return;
  clearTimeout(termTip.hideTimer);
  if (termTip.anchor && termTip.anchor !== anchor) termTip.anchor.removeAttribute('aria-expanded');
  termTip.anchor = anchor;
  termTip.pinned = !!pinned;
  anchor.setAttribute('aria-expanded', 'true');
  tip.innerHTML = `<strong>${g.term}</strong>${g.short}<span class="tip-more">${t('Definição completa no Glossário (Seção 0).')}</span>`;
  tip.hidden = false;
  // Position below the term, or above when there is no room; keep inside the viewport.
  const r = anchor.getBoundingClientRect();
  const box = tip.getBoundingClientRect();
  const margin = 8;
  let top = r.bottom + 6;
  if (top + box.height > window.innerHeight - margin) top = Math.max(margin, r.top - box.height - 6);
  let left = r.left + r.width / 2 - box.width / 2;
  left = Math.min(window.innerWidth - box.width - margin, Math.max(margin, left));
  tip.style.top = `${top}px`;
  tip.style.left = `${left}px`;
}

function hideTermTooltip() {
  if (!termTip.el) return;
  termTip.el.hidden = true;
  if (termTip.anchor) termTip.anchor.removeAttribute('aria-expanded');
  termTip.anchor = null;
  termTip.pinned = false;
}

function scheduleHideTermTooltip() {
  if (termTip.pinned) return;
  clearTimeout(termTip.hideTimer);
  termTip.hideTimer = setTimeout(hideTermTooltip, 150);
}

function initGlossaryTooltips() {
  termTip.el = document.getElementById('term-tooltip');
  if (!termTip.el) return;
  const main = document.querySelector('main') || document.body;
  const termFrom = (e) => e.target.closest && e.target.closest('.gloss-term');

  main.addEventListener('mouseover', e => { const t = termFrom(e); if (t && !termTip.pinned) showTermTooltip(t, false); });
  main.addEventListener('mouseout', e => { if (termFrom(e)) scheduleHideTermTooltip(); });
  main.addEventListener('focusin', e => { const t = termFrom(e); if (t) showTermTooltip(t, false); });
  main.addEventListener('focusout', e => { if (termFrom(e)) { termTip.pinned = false; scheduleHideTermTooltip(); } });
  // Tap/click pins the tooltip open (touch screens have no hover); a second tap closes it.
  main.addEventListener('click', e => {
    const t = termFrom(e);
    if (!t) return;
    e.preventDefault();
    if (termTip.anchor === t && termTip.pinned) hideTermTooltip();
    else showTermTooltip(t, true);
  });
  // The tooltip itself can be hovered (WCAG 1.4.13: hoverable, dismissable, persistent).
  termTip.el.addEventListener('mouseenter', () => clearTimeout(termTip.hideTimer));
  termTip.el.addEventListener('mouseleave', scheduleHideTermTooltip);
  document.addEventListener('click', e => { if (termTip.pinned && !termFrom(e) && !termTip.el.contains(e.target)) hideTermTooltip(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !termTip.el.hidden) hideTermTooltip(); });
  window.addEventListener('scroll', () => { if (!termTip.el.hidden) hideTermTooltip(); }, { passive: true });
  window.addEventListener('resize', hideTermTooltip);

  buildGlossMatchers();
  annotateGlossaryTerms();
  // Cards, cases and feedback are re-rendered with innerHTML; annotate the new text afterwards.
  // Only the sections that changed are re-scanned, at most once per animation frame.
  const dirty = new Set();
  const observer = new MutationObserver(records => {
    const before = dirty.size;
    records.forEach(r => {
      const sec = r.target.closest && r.target.closest('section[id^="section-"]');
      if (sec) dirty.add(sec);
    });
    if (before > 0 || dirty.size === 0) return; // a frame is already scheduled, or nothing relevant
    requestAnimationFrame(() => {
      observer.disconnect();
      dirty.forEach(sec => annotateGlossaryTerms(sec));
      dirty.clear();
      observer.observe(main, { childList: true, subtree: true });
    });
  });
  observer.observe(main, { childList: true, subtree: true });
}

function renderAllQuizzes() {
  renderQuiz('quiz-basic', 'quiz-basic-score', QUIZ_BASIC);
  renderQuiz('quiz-adv', 'quiz-adv-score', QUIZ_ADVANCED);
  renderQuiz('quiz-mito', 'quiz-mito-score', QUIZ_MITO);
  renderQuiz('quiz-galeria', 'quiz-galeria-score', QUIZ_GALERIA);
  renderQuiz('quiz-casos', 'quiz-casos-score', QUIZ_CASOS);
}

function initSectionZero() {
  renderGlossaryCard();
  renderStory();
  applyTable2x2Preset('cao');
  setChallengeFormat('freq');
  newChallengeRound();
  renderAllQuizzes();
}

// ==========================================
// SECTION 2 VIEW MODE: one visualization at a time ("Passo a passo") or all at once ("Ver tudo")
// The parameters (panel 1) stay visible; in step mode the active panel sits beside them.
// ==========================================
const SIM_PANELS = [
  { id: 'sim-panel-impact', label: '2. Impacto', hint: 'Quanto a probabilidade muda?' },
  { id: 'sim-panel-fagan', label: '3. Fagan', hint: 'A mesma conta numa régua' },
  { id: 'sim-panel-freq', label: '4. Pessoas', hint: 'A mesma conta contando pessoas' },
  { id: 'sim-panel-curve', label: '5. Curva', hint: 'Todos os pré-testes de uma vez' }
];
const simView = { mode: 'steps', step: 0 };
try {
  const saved = localStorage.getItem('simViewMode');
  if (saved === 'all' || saved === 'steps') simView.mode = saved;
} catch (e) { /* storage unavailable: keep default */ }

function setSimViewMode(mode) {
  simView.mode = mode;
  try { localStorage.setItem('simViewMode', mode); } catch (e) { /* ignore */ }
  applySimView();
}

function showSimPanel(idx) {
  simView.step = (idx + SIM_PANELS.length) % SIM_PANELS.length;
  applySimView();
}

function simStepGo(delta) {
  showSimPanel(simView.step + delta);
}

function applySimView() {
  const right = document.getElementById('sim-right-col');
  const bottom = document.getElementById('sim-bottom-row');
  if (!right || !bottom) return;
  const freq = document.getElementById('sim-panel-freq');
  const curve = document.getElementById('sim-panel-curve');
  const steps = simView.mode === 'steps';

  if (steps) {
    if (freq.parentElement !== right) right.appendChild(freq);
    if (curve.parentElement !== right) right.appendChild(curve);
    bottom.classList.add('hidden');
  } else {
    if (freq.parentElement !== bottom) bottom.appendChild(freq);
    if (curve.parentElement !== bottom) bottom.appendChild(curve);
    bottom.classList.remove('hidden');
  }
  SIM_PANELS.forEach((pnl, i) => {
    document.getElementById(pnl.id).classList.toggle('hidden', steps && i !== simView.step);
  });

  ['steps', 'all'].forEach(m => {
    const btn = document.getElementById('sim-mode-' + m);
    const active = simView.mode === m;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ' + (active ? 'bg-sky-500 text-slate-950 shadow' : 'text-slate-300 hover:text-white');
  });
  const tabs = document.getElementById('sim-step-tabs');
  tabs.classList.toggle('hidden', !steps);
  document.getElementById('sim-step-nav').classList.toggle('hidden', !steps);
  tabs.innerHTML = SIM_PANELS.map((pnl, i) => {
    const active = i === simView.step;
    return `<button type="button" onclick="showSimPanel(${i})" aria-pressed="${active ? 'true' : 'false'}" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${active ? 'bg-sky-500/20 text-sky-200 border-sky-500/50' : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'}">${pnl.label}</button>`;
  }).join('');
  document.getElementById('sim-step-hint').textContent = steps ? SIM_PANELS[simView.step].hint : '';
  if (bayesChartInstance) bayesChartInstance.resize();
}

// In step mode, make sure a highlighted element of Section 2 is on screen (used by the guided lecture)
function revealSimPanelFor(el) {
  if (simView.mode !== 'steps' || !el) return;
  const idx = SIM_PANELS.findIndex(pnl => document.getElementById(pnl.id).contains(el));
  if (idx >= 0 && idx !== simView.step) showSimPanel(idx);
}

// Keyboard support for the section tabs (WAI-ARIA tabs pattern, automatic activation):
// ←/→ move to the previous/next tab, Home/End to the first/last.
function initTabKeyboard() {
  const list = document.querySelector('[role="tablist"]');
  if (!list) return;
  list.addEventListener('keydown', (ev) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    let next = null;
    if (ev.key === 'ArrowRight') next = (current + 1) % tabs.length;
    else if (ev.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    else if (ev.key === 'Home') next = 0;
    else if (ev.key === 'End') next = tabs.length - 1;
    if (next === null) return;
    ev.preventDefault();
    tabs[next].focus();
    tabs[next].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    switchSection(tabs[next].id.replace('tab-btn-', ''));
  });
}

// ==========================================
// LANGUAGE (texts and lookup in js/i18n.js, English version in js/en.js)
// ==========================================
captureStaticTexts();
captureDataTexts([
  CLINICAL_SIGNS_DB, CLINICAL_CASES_DB, ELITE_SIGNS, SIGN_CI, GLOSSARY,
  QUIZ_BASIC, QUIZ_ADVANCED, QUIZ_MITO, QUIZ_GALERIA, QUIZ_CASOS,
  WALKTHROUGH_STEPS, ICON_LABELS, T2_CONTEXT, SIM_PANELS
]);

function updateLanguageButton() {
  const toEnglish = i18n.lang === 'pt';
  const btn = document.getElementById('btn-lang');
  btn.lang = toEnglish ? 'en' : 'pt-BR';
  btn.title = toEnglish ? 'Switch to English' : 'Mudar para português';
  btn.setAttribute('aria-label', btn.title);
  document.getElementById('btn-lang-short').textContent = toEnglish ? 'EN' : 'PT';
  document.getElementById('btn-lang-label').textContent = toEnglish ? 'English' : 'Português';
}

// Redraw everything generated by JavaScript, keeping the reader's place (tab, sliders, answers).
function renderCurrentLanguage() {
  hideTermTooltip();
  buildGlossMatchers();
  if (typeof lucide !== 'undefined') lucide.createIcons();
  if (bayesChartInstance) { bayesChartInstance.destroy(); bayesChartInstance = null; }
  populatePresetDropdown();
  setAudienceMode(state.audienceMode); // also redraws the reasoning paths, trap demo, simulator, gallery and cases
  updateEliteCardUI();
  renderGlossaryCard();
  renderStory();
  renderTable2x2();
  renderChallengePrompt();
  renderChallengeResult();
  renderChallengeStats();
  renderAllQuizzes();
  applySimView();
  if (wtActive) renderWalkthroughText();
  updateLanguageButton();
}

async function toggleLanguage() {
  const lang = i18n.lang === 'pt' ? 'en' : 'pt';
  try {
    await applyLanguage(lang);
  } catch (e) {
    alert('Não foi possível carregar a versão em inglês. Verifique a conexão e tente de novo.\nCould not load the English version. Check your connection and try again.');
    return;
  }
  rememberLanguage(lang);
  renderCurrentLanguage();
}

// ==========================================
// INITIALIZATION ON LOAD
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  populatePresetDropdown();
  selectReasoningPath('deductive');
  updateTrapDemo();
  updateSimulatorUI();
  renderGallery();
  renderClinicalCase();
  updateEliteCardUI();
  initSectionZero();
  applySimView();
  initTabKeyboard();
  initGlossaryTooltips();
  switchSection(state.activeSection); // sets aria-selected and the roving tabindex
  updateLanguageButton();
  if (preferredLanguage() === 'en') {
    // css/app.css hides the page while <html class="lang-loading"> is set, to avoid a flash of Portuguese
    document.documentElement.classList.add('lang-loading');
    applyLanguage('en')
      .then(renderCurrentLanguage, e => console.warn(e)) // could not load: stay in Portuguese
      .finally(() => document.documentElement.classList.remove('lang-loading'));
  }
});
