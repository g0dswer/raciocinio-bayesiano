// Run with: npm test   (or: node --test tests/*.test.js)
// Expected values were worked out by hand; the comment next to each shows the arithmetic.
const test = require('node:test');
const assert = require('node:assert/strict');
const B = require('../js/bayes.js');
const D = require('../js/data.js');

const close = (actual, expected, tol = 1e-3, msg) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${msg || ''} expected ${expected}, got ${actual}`);

test('likelihood ratios', () => {
  close(B.calcLRPos(90, 95), 18);              // 0,90 / 0,05
  close(B.calcLRNeg(90, 95), 0.10 / 0.95);     // 0,10 / 0,95
  close(B.calcLRPos(2, 98), 1);                // Brudzinski (Nakao 2014): 0,02 / 0,02
  close(B.calcLRNeg(2, 98), 1);                // 0,98 / 0,98
  close(B.calcLRPos(96, 86), 6.857);           // FAN 1:160: 0,96 / 0,14
  close(B.calcLRNeg(96, 86), 0.0465, 1e-4);    // 0,04 / 0,86
  // Lachs 1992 dipstick: low vs high clinical suspicion (spectrum effect)
  close(B.calcLRPos(56, 78), 2.545);
  close(B.calcLRPos(92, 42), 1.586);
  close(B.calcLRNeg(56, 78), 0.564);
  close(B.calcLRNeg(92, 42), 0.190);
});

test('post-test probability via odds', () => {
  close(B.calcPostTestProbFromLR(50, 4), 80);              // odds 1 × 4 = 4 → 4/5
  close(B.calcPostTestProbFromLR(20, 0.25), 100 / 17, 1e-6); // odds 0,25 × 0,25 = 1/16 → 1/17
  close(B.calcPostTestProbFromLR(37, 1), 37, 1e-9);         // LR 1 changes nothing
  close(B.calcPostTestProbFromLR(2.6, 44.1), 54.07, 0.01);  // Elite card: expansão torácica
  close(B.calcPostTestProbFromLR(60, 1.586), 70.4, 0.05);   // Case 4, high suspicion, dipstick +
  close(B.calcPostTestProbFromLR(60, 0.190), 22.2, 0.05);   // Case 4, high suspicion, dipstick −
  close(B.sequentialPostTest(20, [2, 3]), 60);              // odds 0,25 × 6 = 1,5 → 60%
  close(B.sequentialPostTest(20, []), 20);
});

test('McGee 2002 rule of thumb is only an approximation (±10 points between 10% and 90%)', () => {
  for (const pre of [10, 30, 50, 70, 90]) {
    for (const [lr, shift] of [[2, 15], [5, 30], [10, 45], [0.5, -15], [0.2, -30], [0.1, -45]]) {
      const exact = B.calcPostTestProbFromLR(pre, lr) - pre;
      // The rule is meant for the middle range; near the edges probabilities saturate, so compare only where it applies
      if (pre + shift > 0 && pre + shift < 100) assert.ok(Math.abs(exact - shift) <= 11, `pre ${pre}, LR ${lr}: exact ${exact.toFixed(1)} vs rule ${shift}`);
    }
  }
});

test('PPV from Se/Sp/pre-test (numbers quoted in the page)', () => {
  close(B.ppvFrom(2, 90, 95), 100 * 18 / 67);  // sniffer dog: 18 / (18 + 49)
  close(B.ppvFrom(30, 90, 95), 100 * 270 / 305); // dog with suspects
  close(B.ppvFrom(30, 96, 86), 74.61, 0.01);   // FAN with strong suspicion
  close(B.ppvFrom(1, 100, 90), 100 * 10 / 109); // quiz question 2
  close(B.ppvFrom(0.05, 96, 86), 0.34, 0.01);  // FAN in a check-up (screening)
});

test('2×2 counts of Section 0 match the story', () => {
  assert.deepEqual(B.table2x2Counts(2, 90, 95), D.STORY_COUNTS_ALL);
  assert.deepEqual(B.table2x2Counts(30, 90, 95), D.STORY_COUNTS_SUSPECTS);
  assert.deepEqual(B.table2x2Counts(30, 96, 86), { tp: 288, fn: 12, fp: 98, tn: 602 });
  for (const [p, se, sp] of [[1, 1, 1], [90, 99, 99], [37, 63, 71]]) {
    const c = B.table2x2Counts(p, se, sp);
    assert.equal(c.tp + c.fn + c.fp + c.tn, 1000);
    Object.values(c).forEach(v => assert.ok(Number.isInteger(v) && v >= 0));
  }
});

test('flash challenge: every scenario gives whole people out of 10.000', () => {
  for (const p of D.CH_PREVS) for (const se of D.CH_SES) for (const sp of D.CH_SPS) {
    const d = 100 * p, tp = d * se / 100, fp = (10000 - d) * (100 - sp) / 100;
    assert.ok(Number.isInteger(tp) && Number.isInteger(fp), `${p}/${se}/${sp}`);
  }
});

test('natural-frequency population grows until true positives are visible', () => {
  const fan = B.naturalFrequencyCounts(0.05, 96, 86);       // FAN screening
  assert.deepEqual([fan.total, fan.diseased, fan.tp, fan.fp], [100000, 50, 48, 13993]);
  const refl = B.naturalFrequencyCounts(0.5, 72, 91);       // refluxo abdominojugular
  assert.deepEqual([refl.total, refl.tp, refl.fp], [10000, 36, 895]);
  const big = B.naturalFrequencyCounts(20, 50, 50);
  assert.equal(big.total, 1000);
  for (const c of [fan, refl, big]) {
    assert.equal(c.tp + c.fn, c.diseased);
    assert.equal(c.tn + c.fp, c.healthy);
    assert.equal(c.diseased + c.healthy, c.total);
  }
  assert.equal(B.naturalFrequencyCounts(0.0001, 0.1, 99).total, 10000000); // capped
});

test('100-dot split keeps both kinds visible unless exactly 0% or 100%', () => {
  assert.deepEqual(B.dotSplit(0.34), { trueDots: 1, falseDots: 99 });
  assert.deepEqual(B.dotSplit(99.99), { trueDots: 99, falseDots: 1 });
  assert.deepEqual(B.dotSplit(50), { trueDots: 50, falseDots: 50 });
  assert.deepEqual(B.dotSplit(0), { trueDots: 0, falseDots: 100 });
  assert.deepEqual(B.dotSplit(100), { trueDots: 100, falseDots: 0 });
});

test('Fagan nomogram: pre-test, LR and post-test are collinear', () => {
  const { probToYPre, probToYPost, lrToY } = B.faganScales(35, 305);
  for (const pre of [0.05, 1, 20, 50, 90]) {
    for (const lr of [0.01, 0.2, 1, 4, 44.1]) {
      const post = B.calcPostTestProbFromLR(pre, lr);
      if (post < 0.01 || post > 99.9) continue; // outside the drawn scale (clamped)
      close(lrToY(lr), (probToYPre(pre) + probToYPost(post)) / 2, 1e-6, `pre ${pre} LR ${lr}`);
    }
  }
  close(lrToY(1), (35 + 305) / 2, 1e-9);       // LR 1 sits in the middle
  close(probToYPre(0.01), 35, 1e-6);           // top of the scale
  close(probToYPost(0.01), 305, 1e-6);         // inverted on the right
});

test('pre-test slider (log-odds scale) round-trips the preset values', () => {
  for (const p of [0.05, 0.1, 0.5, 2.6, 20, 50, 80]) {
    close(B.sliderToPretest(B.pretestToSlider(p)), p, 1e-9, `pre ${p}`);
  }
});

test('pt-BR formatting', () => {
  assert.equal(B.fmt(1234.5, 1), '1.234,5');
  assert.equal(B.formatPct(0.05), '0,050%');
  assert.equal(B.formatPct(26.866), '26,9%');
  assert.equal(B.formatPct(99.786), '99,79%');
  assert.equal(B.formatInt(13993), '13.993');
});

test('kappa example in the advanced quiz', () => {
  const pe = 0.1 * 0.1 + 0.9 * 0.9;             // agreement expected by chance
  close(pe, 0.82, 1e-9);
  close((0.90 - pe) / (1 - pe), 0.444, 1e-3);
});

test('data integrity', () => {
  const ids = D.CLINICAL_SIGNS_DB.map(s => s.id);
  assert.equal(new Set(ids).size, ids.length, 'unique sign ids');
  assert.equal(ids.length, 14, 'the page says 14 signs');
  for (const s of D.CLINICAL_SIGNS_DB) {
    assert.ok(s.se > 0 && s.se < 100 && s.sp > 0 && s.sp < 100, s.id);
    assert.ok(s.defaultPretest > 0 && s.defaultPretest < 100, s.id);
  }
  for (const c of D.CLINICAL_CASES_DB) {
    for (const st of c.steps) {
      const lrs = st.lrByScenario || [st.lr];
      if (st.lrByScenario) assert.equal(st.lrByScenario.length, c.scenarios.length, st.id);
      lrs.forEach(lr => assert.ok(lr > 0, st.id));
    }
  }
  // Case LRs that come from Se/Sp must match them
  const steps = Object.fromEntries(D.CLINICAL_CASES_DB.flatMap(c => c.steps.map(s => [s.id, s])));
  const fanPos = Object.values(steps).find(s => s.group === 'fan' && s.lr > 1);
  const fanNeg = Object.values(steps).find(s => s.group === 'fan' && s.lr < 1);
  close(fanPos.lr, B.calcLRPos(96, 86));
  close(fanNeg.lr, B.calcLRNeg(96, 86), 1e-4);
  const dip = Object.values(steps).filter(s => s.group === 'dipstick');
  const pos = dip.find(s => s.lrByScenario[0] > 1), neg = dip.find(s => s.lrByScenario[0] < 1);
  close(pos.lrByScenario[0], B.calcLRPos(56, 78)); close(pos.lrByScenario[1], B.calcLRPos(92, 42));
  close(neg.lrByScenario[0], B.calcLRNeg(56, 78)); close(neg.lrByScenario[1], B.calcLRNeg(92, 42));
  // Every quiz question has exactly one right answer and feedback for every option
  for (const q of [...D.QUIZ_BASIC, ...D.QUIZ_ADVANCED]) {
    assert.equal(q.options.filter(o => o.ok).length, 1, q.q);
    q.options.forEach(o => assert.ok(o.fb && o.fb.length > 10, q.q));
  }
});
