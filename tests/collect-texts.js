// Collects every Portuguese text the page can show, from the same places js/i18n.js reads:
// index.html (blocks and attributes), the t('…') calls in js/app.js and the data objects.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const I = require('../js/i18n.js');

const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const VOID = new Set(['meta', 'link', 'input', 'br', 'img', 'hr']);

// Small parser, enough for our own well-formed index.html (throws if tags do not match)
function parseBody(html) {
  const body = html.slice(html.indexOf('<body'), html.indexOf('</body>') + 7).replace(/<!--[\s\S]*?-->/g, '');
  const root = { name: 'root', children: [], own: '', attrs: {} };
  const stack = [root];
  const re = /<(\/?)([a-z][a-z0-9]*)((?:\s+[a-zA-Z0-9-]+(?:="[^"]*")?)*)\s*(\/?)>|([^<]+)/g;
  let m, last = 0;
  while ((m = re.exec(body)) !== null) {
    if (m.index !== last) throw new Error('index.html: could not parse near ' + body.slice(last, last + 80));
    last = re.lastIndex;
    const top = stack[stack.length - 1];
    if (m[5] !== undefined) {
      // the browser turns a bare > or & into &gt; / &amp;, and the key would no longer match
      if (/>|&(?!#?\w+;)/.test(m[5]) && !/^(script|style)$/.test(top.name)) throw new Error('index.html: write &gt; or &amp; in: ' + m[5].trim());
      top.own += m[5];
      continue;
    }
    if (m[1]) {
      if (top.name !== m[2]) throw new Error(`index.html: </${m[2]}> closes <${top.name}>`);
      top.html = body.slice(top.start, m.index);
      stack.pop();
      continue;
    }
    const attrs = Object.fromEntries([...m[3].matchAll(/([a-zA-Z0-9-]+)(?:="([^"]*)")?/g)].map(a => [a[1], a[2] || '']));
    const el = { name: m[2], attrs, children: [], own: '', start: re.lastIndex };
    top.children.push(el);
    if (!VOID.has(el.name) && !m[4]) stack.push(el);
  }
  return root.children[0];
}

function staticTexts() {
  const html = read('index.html');
  const out = [html.match(/<title>([^<]*)<\/title>/)[1]];
  const visit = (el) => {
    if (el.name === 'script' || el.name === 'style' || 'data-no-i18n' in el.attrs) return;
    I.I18N_ATTRS.forEach(a => { if (el.attrs[a] && I.needsTranslation(el.attrs[a])) out.push(el.attrs[a]); });
    if (I.needsTranslation(el.own)) out.push(el.html);
    else el.children.forEach(visit);
  };
  visit(parseBody(html));
  return out;
}

function codeTexts() {
  return [...read('js/app.js').matchAll(/\bt\(\s*(?:'((?:[^'\\\n]|\\.)*)'|`([^`]*)`)/g)].map(m => m[1] !== undefined ? m[1] : m[2]);
}

// Runs the real scripts with a fake page and keeps what js/app.js hands to captureDataTexts()
function dataTexts() {
  const out = [];
  const context = {
    module: undefined, console, URLSearchParams,
    window: { addEventListener() {}, matchMedia: null },
    document: {},
    collectRoots: roots => roots.forEach(r => I.walkTexts(r, (o, f, text) => out.push(text)))
  };
  vm.runInNewContext(
    read('js/i18n.js') + '\n;captureStaticTexts = () => {}; captureDataTexts = collectRoots;\n' +
    read('js/data.js') + '\n' + read('js/bayes.js') + '\n' + read('js/app.js'), context);
  return out;
}

// Portuguese keys, in reading order, without repetitions
function collectKeys() {
  return [...new Set([...staticTexts(), ...codeTexts(), ...dataTexts()].map(s => I.splitMarkup(s).key))];
}

module.exports = { collectKeys, staticTexts, codeTexts, dataTexts };
