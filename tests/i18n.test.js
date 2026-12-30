// The English version must cover every text on the site and say the same thing, number by number.
// Run with: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const D = require('../js/data.js');
const B = require('../js/bayes.js');
const I = require('../js/i18n.js');
const { EN_TEXTS, GLOSSARY_PATTERNS_EN } = require('../js/en.js');
const { collectKeys } = require('./collect-texts.js');

const keys = collectKeys();
const pairs = Object.entries(EN_TEXTS);
const report = list => list.map(s => '\n  - ' + s).join('');

test('every Portuguese text has an English version, and no entry is left over', () => {
  assert.ok(keys.length > 900, `only ${keys.length} texts found: the collector is broken`);
  const missing = keys.filter(k => !(EN_TEXTS[k] || '').trim());
  const current = new Set(keys);
  const extra = pairs.map(p => p[0]).filter(k => !current.has(k));
  assert.equal(missing.length, 0, 'missing in js/en.js:' + report(missing));
  assert.equal(extra.length, 0, 'no longer on the site, remove from js/en.js:' + report(extra));
});

test('translations keep the same tags and placeholders', () => {
  const marks = s => (s.match(/<[^>]+>|\{\w+\}/g) || []).sort().join(' ');
  const bad = pairs.filter(([pt, en]) => marks(pt) !== marks(en)).map(p => p[1]);
  assert.equal(bad.length, 0, report(bad));
});

test('tags in the translations are well nested', () => {
  pairs.forEach(([, en]) => {
    const open = [];
    for (const [, slash, name] of en.matchAll(/<(\/?)(\w+)>/g)) {
      if (name === 'br') continue;
      if (slash) assert.equal(open.pop(), name, en); else open.push(name);
    }
    assert.equal(open.length, 0, en);
  });
});

// "0,05%" and "1.000" in Portuguese are "0.05%" and "1,000" in English; everything else is equal
const PT_NUMBER = /\d+(?:[.,]\d+)*/g;
const toEnglishNumber = n => (/^\d{1,3}(\.\d{3})+$/.test(n) ? n.replace(/\./g, ',') : n.replace(/,/g, '.'));
const numbers = (s, fix) => new Set((s.replace(/<[^>]+>|https?:\S+|doi:\S+/g, ' ').match(PT_NUMBER) || []).map(fix));

// Numbers that only the English sentence spells out: "século XIX", and "of the 1,000 people"
// (the Portuguese says just "{bTp} pessoas", but English would give "1 people")
const mayAdd = (n, pt) => (n === '19' && pt.includes('século XIX')) || (n === '1,000' && /^\{b[TF][pn]\}/.test(pt));

test('translations keep every number', () => {
  const bad = [];
  pairs.forEach(([pt, en]) => {
    const a = numbers(pt, toEnglishNumber);
    const b = numbers(en, n => n);
    const diff = [...[...a].filter(n => !b.has(n)).map(n => `PT ${n}`), ...[...b].filter(n => !a.has(n) && !mayAdd(n, pt)).map(n => `EN ${n}`)];
    if (diff.length) bad.push(`${diff.join(', ')} → ${en}`);
  });
  assert.equal(bad.length, 0, report(bad));
});

test('translations keep comparison signs and test results', () => {
  const signs = s => (s.replace(/<[^>]+>/g, ' ').match(/[≈≤≥≠÷×→]|&[gl]t;|LR[+−-]|[PTD]\([^)]*\)/g) || [])
    .filter(x => !x.includes('(')).sort().join(' ');
  const bad = pairs.filter(([pt, en]) => signs(pt) !== signs(en)).map(([pt, en]) => `${signs(pt)} | ${signs(en)} | ${en}`);
  assert.equal(bad.length, 0, report(bad));
});

test('no Portuguese left in the English text', () => {
  const words = /(?<!\p{L})(?:não|são|que|uma|com|para|dos|das|pelo|pela|quem|mais|exame|sinal|doença|paciente|teste|chance de|caso|sem|FAN|VPP|VPN|IC|UFC|LES|TVP|STC|PS|LCR)(?!\p{L})/u;
  // author names keep their accents
  const bad = pairs.map(p => p[1]).filter(en => !en.startsWith('<strong>Authors:')).filter(en => words.test(en) || /[ãõçáéíóúâêô]/i.test(en));
  assert.equal(bad.length, 0, report(bad));
});

test('English glossary patterns cover every term and match its name', () => {
  assert.deepEqual(Object.keys(GLOSSARY_PATTERNS_EN).sort(), D.GLOSSARY.map(g => g.id).sort());
  D.GLOSSARY.forEach(g => {
    const re = new RegExp('(?<![\\p{L}\\p{N}])(?:' + GLOSSARY_PATTERNS_EN[g.id].join('|') + ')(?![\\p{L}\\p{N}])', 'iu');
    assert.match(EN_TEXTS[I.splitMarkup(g.term).key], re);
    GLOSSARY_PATTERNS_EN[g.id].forEach(p => assert.doesNotMatch(p, /\((?!\?)/, 'use (?:…) groups only'));
  });
});

test('t() translates, restores the attributes of the tags and fills the placeholders', () => {
  const { key, tags } = I.splitMarkup('<b>a</b> <span class="x">{n}</span>');
  assert.equal(key, '<b>a</b> <0>{n}</0>');
  assert.equal(I.joinMarkup('<0>{n}</0> <b>c</b>', tags), '<span class="x">{n}</span> <b>c</b>');
  I.i18n.dict = { [key]: '<0>{n}</0> <b>c</b>' };
  I.i18n.lang = 'en';
  try {
    assert.equal(I.t('<b>a</b> <span class="x">{n}</span>', { n: 3 }), '<span class="x">3</span> <b>c</b>');
  } finally {
    I.i18n.lang = 'pt';
    I.i18n.dict = {};
    I.i18n.cache.clear();
  }
});

test('numbers follow the language', () => {
  const fmt = () => [B.formatPct(4.23), B.formatInt(14000)].join(' ');
  B.setNumberLocale('en-US');
  try { assert.match(fmt(), /^4\.2% 14,000$/); } finally { B.setNumberLocale('pt-BR'); }
  assert.match(fmt(), /^4,2% 14\.000$/);
});
