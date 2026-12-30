// Pure Bayes / odds / formatting helpers. No DOM access here, so the Node
// test suite (tests/bayes.test.js) can check every number the page shows.
// Percentages are 0–100 throughout, as in the UI.

function calcLRPos(sePct, spPct) {
  const se = sePct / 100;
  const sp = spPct / 100;
  const fpr = Math.max(0.0001, 1 - sp);
  return se / fpr;
}

function calcLRNeg(sePct, spPct) {
  const se = sePct / 100;
  const sp = Math.max(0.0001, spPct / 100);
  return (1 - se) / sp;
}

function calcPostTestProbFromLR(pretestPct, lr) {
  const p = Math.min(0.9995, Math.max(0.0001, pretestPct / 100));
  const preOdds = p / (1 - p);
  const postOdds = preOdds * lr;
  const postProb = postOdds / (1 + postOdds);
  return postProb * 100;
}

// Number formatting: pt-BR (decimal comma) unless the page is switched to English
let numberLocale = 'pt-BR';
function setNumberLocale(locale) { numberLocale = locale; }

function fmt(val, digits) {
  return Number(val).toLocaleString(numberLocale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function formatPct(val) {
  if (val < 0.1) return fmt(val, 3) + '%';
  if (val < 1 || val > 99) return fmt(val, 2) + '%';
  return fmt(val, 1) + '%';
}

function formatInt(val) {
  return Math.round(val).toLocaleString(numberLocale);
}

// Pre-test slider uses a log-odds scale so that screening values (0,01%–1%) are reachable
function pretestToSlider(pPct) {
  const p = Math.min(99.5, Math.max(0.01, pPct)) / 100;
  return Math.log10(p / (1 - p));
}

function sliderToPretest(v) {
  const odds = Math.pow(10, v);
  const pct = 100 * odds / (1 + odds);
  // round to a readable precision
  if (pct < 1) return Math.round(pct * 100) / 100;
  if (pct < 10) return Math.round(pct * 10) / 10;
  return Math.round(pct * 2) / 2;
}

// Population for the natural-frequency panel: start at 1.000 people and grow by ×10
// until at least `minTP` true positives exist (so rounding does not erase them).
function naturalFrequencyCounts(prePct, sePct, spPct, minTP = 20, maxTotal = 10000000) {
  let total = 1000;
  while (total < maxTotal && total * (prePct / 100) * (sePct / 100) < minTP) total *= 10;
  const diseased = Math.round(total * (prePct / 100));
  const healthy = total - diseased;
  const tp = Math.round(diseased * (sePct / 100));
  const tn = Math.round(healthy * (spPct / 100));
  return { total, diseased, healthy, tp, fn: diseased - tp, tn, fp: healthy - tn };
}

// 100-dot grid: how many of 100 people with the active result are "true" (PPV or NPV share).
// Keeps at least one dot of each kind visible when the share is not exactly 0% or 100%.
function dotSplit(sharePct) {
  let trueDots = Math.round(sharePct);
  if (sharePct > 0 && trueDots === 0) trueDots = 1;
  if (sharePct < 100 && trueDots === 100) trueDots = 99;
  return { trueDots, falseDots: 100 - trueDots };
}

// 2×2 table of Section 0 (whole people out of `total`).
function table2x2Counts(prevPct, sePct, spPct, total = 1000) {
  const d = Math.round(total * prevPct / 100);
  const tp = Math.round(d * sePct / 100);
  const nd = total - d;
  const fp = Math.round(nd * (100 - spPct) / 100);
  return { tp, fn: d - tp, fp, tn: nd - fp };
}

// Positive predictive value straight from Se/Sp/pre-test (exact, no rounding).
function ppvFrom(prePct, sePct, spPct) {
  const p = prePct / 100, se = sePct / 100, sp = spPct / 100;
  const tp = p * se, fp = (1 - p) * (1 - sp);
  return tp + fp > 0 ? 100 * tp / (tp + fp) : 0;
}

// Sequential update with several LRs (assumes conditional independence: see Case 2 caveat).
function sequentialPostTest(prePct, lrs) {
  return lrs.reduce((prob, lr) => calcPostTestProbFromLR(prob, lr), prePct);
}

// Geometry of the Fagan nomogram: three parallel axes, pre-test on the left (0,01% at the top),
// post-test on the right (inverted), LR in the middle at half the scale.
function faganScales(topY, botY, pMin = 0.0001, pMax = 0.999) {
  const height = botY - topY;
  const minLogOdds = Math.log10(pMin / (1 - pMin));
  const maxLogOdds = Math.log10(pMax / (1 - pMax));
  const range = maxLogOdds - minLogOdds;
  const norm = (pPct) => {
    const p = Math.min(pMax, Math.max(pMin, pPct / 100));
    return (Math.log10(p / (1 - p)) - minLogOdds) / range;
  };
  return {
    probToYPre: (pPct) => topY + norm(pPct) * height,
    probToYPost: (pPct) => botY - norm(pPct) * height,
    // For a straight line, yPre + yPost = topY + botY − height·log10(LR)/range, so its midpoint is:
    lrToY: (lr) => (topY + botY) / 2 - Math.log10(Math.min(1000, Math.max(0.001, lr))) * height / (2 * range)
  };
}

// Wilson score interval for a proportion x/n, in percent (z = 1.96 → 95%).
// Preferred over the simple ±1.96·SE interval because it stays inside 0–100% and behaves
// well with small counts (e.g. 1 of 47), which is exactly the situation in small cohorts.
function wilsonCI(x, n, z = 1.96) {
  if (!(n > 0) || x < 0 || x > n) return null;
  const p = x / n;
  const z2 = z * z;
  const denom = 1 + z2 / n;
  const center = (p + z2 / (2 * n)) / denom;
  const half = (z * Math.sqrt(p * (1 - p) / n + z2 / (4 * n * n))) / denom;
  return [Math.max(0, center - half) * 100, Math.min(1, center + half) * 100];
}

// Allow `require()` from the Node test suite; ignored by the browser.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    calcLRPos, calcLRNeg, calcPostTestProbFromLR, fmt, formatPct, formatInt, setNumberLocale,
    pretestToSlider, sliderToPretest, naturalFrequencyCounts, dotSplit, table2x2Counts,
    ppvFrom, sequentialPostTest, faganScales, wilsonCI
  };
}
