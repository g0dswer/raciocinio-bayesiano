// Language switch (Portuguese ⇄ English). No DOM access at load time except in the browser-only
// part at the bottom, so tests/i18n.test.js can check that nothing is left untranslated.
//
// Portuguese is the source language and stays where it always was: index.html, js/data.js and the
// t('…') calls in js/app.js. js/en.js maps each Portuguese text to its English version.
// The Portuguese text itself is the key, so editing a sentence without updating js/en.js makes
// `npm test` fail instead of silently leaving an outdated translation on the page.
//
// In keys, tags that carry attributes are written as <0>…</0>, <1>…</1> (in order of appearance);
// plain tags (<strong>, <em>, <br>) and {placeholders} are written as they are.

const I18N_LOCALES = {
  pt: { htmlLang: 'pt-BR', number: 'pt-BR' },
  en: { htmlLang: 'en', number: 'en-US' }
};

const I18N_ATTRS = ['aria-label', 'title', 'placeholder'];

// Data fields that are codes, not text shown to the reader
const I18N_CODE_FIELDS = new Set(['id', 'category', 'color', 'ctx', 'mode', 'kind', 'group', 'patterns']);

// Text to translate: anything with letters, or a number with a decimal comma ("≈ 0,3%" → "≈ 0.3%")
function needsTranslation(html) {
  return /\p{L}|\d,\d/u.test(html.replace(/<[^>]*>/g, '').replace(/&[a-z]+;/gi, ''));
}

// '<strong>a</strong> <span class="x">b</span>' → { key: '<strong>a</strong> <0>b</0>', tags: [{open, name}] }
function splitMarkup(html) {
  const tags = [];
  const open = [];
  const key = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/<(\/?)([a-z][a-z0-9]*)(\s[^>]*)?>/gi, (tag, slash, name, attrs) => {
      if (slash) {
        const n = open.pop();
        return n === null ? tag : `</${n}>`;
      }
      if (/^br$/i.test(name)) return tag;
      if (!attrs || !attrs.trim()) { open.push(null); return tag; }
      tags.push({ open: tag, name });
      open.push(tags.length - 1);
      return `<${tags.length - 1}>`;
    });
  return { key, tags };
}

function joinMarkup(text, tags) {
  return text.replace(/<(\/?)(\d+)>/g, (_, slash, n) => (slash ? `</${tags[n].name}>` : tags[n].open));
}

// Calls fn(owner, field, text) for every text shown to the reader inside `root`
function walkTexts(root, fn, seen = new Set()) {
  if (!root || typeof root !== 'object' || seen.has(root)) return;
  seen.add(root);
  Object.keys(root).forEach(field => {
    if (I18N_CODE_FIELDS.has(field)) return;
    const value = root[field];
    if (typeof value === 'string') { if (needsTranslation(value)) fn(root, field, value); }
    else walkTexts(value, fn, seen);
  });
}

const i18n = { lang: 'pt', dict: {}, cache: new Map() };

function translate(source) {
  if (i18n.lang === 'pt') return source;
  if (i18n.cache.has(source)) return i18n.cache.get(source);
  const { key, tags } = splitMarkup(source);
  const found = Object.prototype.hasOwnProperty.call(i18n.dict, key);
  if (!found) console.warn('[i18n] missing English text for:', key);
  const out = found ? joinMarkup(i18n.dict[key], tags) : source;
  i18n.cache.set(source, out);
  return out;
}

// t('De {n} pessoas', { n: 10 }). Always pass a literal: the tests collect these strings.
function t(source, vars) {
  const text = translate(source);
  return vars ? text.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? vars[name] : m)) : text;
}

// Allow `require()` from the Node test suite; ignored by the browser.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { I18N_LOCALES, I18N_ATTRS, i18n, t, needsTranslation, splitMarkup, joinMarkup, walkTexts };
}

// ==========================================
// BROWSER ONLY
// ==========================================
const i18nPage = { blocks: null, attrs: null, data: null, title: '' };

// Remember the Portuguese page before any script changes it. A "block" is the outermost element
// that has text of its own; it is translated as a whole, so sentences are never cut in pieces.
function captureStaticTexts() {
  i18nPage.blocks = [];
  i18nPage.attrs = [];
  i18nPage.title = document.title;
  const visit = (el) => {
    if (el.matches('script, style, [data-no-i18n]')) return;
    I18N_ATTRS.forEach(name => {
      const value = el.getAttribute(name);
      if (value && needsTranslation(value)) i18nPage.attrs.push({ el, name, value });
    });
    const ownText = [...el.childNodes].some(n => n.nodeType === Node.TEXT_NODE && needsTranslation(n.nodeValue));
    if (ownText) i18nPage.blocks.push({ el, html: el.innerHTML });
    else [...el.children].forEach(visit);
  };
  visit(document.body);
}

function captureDataTexts(roots) {
  i18nPage.data = [];
  roots.forEach(root => walkTexts(root, (owner, field, text) => i18nPage.data.push({ owner, field, text })));
}

function loadEnglish() {
  if (typeof EN_TEXTS !== 'undefined') return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'js/en.js';
    s.onload = resolve;
    s.onerror = () => { s.remove(); reject(new Error('js/en.js did not load')); };
    document.head.appendChild(s);
  });
}

// Translates the static page and the data; js/app.js then redraws everything it generates.
async function applyLanguage(lang) {
  if (lang === 'en') {
    await loadEnglish();
    i18n.dict = EN_TEXTS;
  }
  i18n.lang = lang;
  i18n.cache.clear();
  setNumberLocale(I18N_LOCALES[lang].number);
  document.documentElement.lang = I18N_LOCALES[lang].htmlLang;
  document.title = translate(i18nPage.title);
  i18nPage.blocks.forEach(b => { b.el.innerHTML = translate(b.html); });
  i18nPage.attrs.forEach(a => a.el.setAttribute(a.name, translate(a.value)));
  i18nPage.data.forEach(d => { d.owner[d.field] = translate(d.text); });
}

// ?lang=en in the address wins (shareable link), then the last choice, then Portuguese
function preferredLanguage() {
  const fromUrl = (new URLSearchParams(location.search).get('lang') || '').slice(0, 2).toLowerCase();
  if (I18N_LOCALES[fromUrl]) return fromUrl;
  try {
    const saved = localStorage.getItem('lang');
    if (I18N_LOCALES[saved]) return saved;
  } catch (e) { /* storage unavailable */ }
  return 'pt';
}

function rememberLanguage(lang) {
  try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
  try {
    const url = new URL(location.href);
    if (lang === 'pt') url.searchParams.delete('lang'); else url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
  } catch (e) { /* ignore */ }
}
