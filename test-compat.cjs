const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('script.js', 'utf8');
const icons = fs.readFileSync('icon-paths.js', 'utf8');
const css = fs.readFileSync('utilities.css', 'utf8');

for (const match of html.matchAll(/(?:src|href|data-cert-src)="([^"]+)"/g)) {
  const path = match[1];
  if (/^(?:https?:|mailto:|tel:|#|about:)/i.test(path)) continue;
  assert(fs.existsSync(path.split(/[?#]/)[0]), 'Missing local asset: ' + path);
}
assert(!html.includes('cdn.tailwindcss.com'));
assert(!html.includes('fonts.googleapis.com'));
assert(css.includes('@media(min-width:768px)'));
assert.strictEqual([...html.matchAll(/data-cert-src="/g)].length, 6);

function element() {
  const handlers = {};
  const classes = new Set();
  return {
    hidden: false, style: {}, attributes: {}, handlers,
    classList: {add: (...xs) => xs.forEach(x => classes.add(x)), remove: (...xs) => xs.forEach(x => classes.delete(x))},
    addEventListener: (name, fn) => { handlers[name] = fn; },
    setAttribute(name, value) { this.attributes[name] = value; },
    getAttribute(name) { return this.attributes[name]; },
    querySelector() { return this; },
    querySelectorAll() { return []; },
    focus() {}
  };
}
const ids = Object.fromEntries(['theme-toggle','theme-icon','mobile-nav-drawer','drawer-open-btn','drawer-close-btn','cert-modal','cert-modal-title','cert-modal-org','cert-frame','cert-open'].map(id => [id,element()]));
ids['cert-modal'].hidden = true;
ids['mobile-nav-drawer'].hidden = true;
const root = element();
const doc = element();
doc.documentElement = root;
doc.body = element();
doc.getElementById = id => ids[id] || null;
const ready = [];
doc.addEventListener = (name, fn) => { if(name === 'DOMContentLoaded') ready.push(fn); };
const win = {matchMedia: () => ({matches:false}), addEventListener() {}, innerWidth: 400};
const context = vm.createContext({window:win, document:doc, localStorage:{getItem(){throw Error('disabled');},setItem(){throw Error('disabled');}}, console});
vm.runInContext(icons, context);
vm.runInContext(js, context);
ready.forEach(fn => fn());
ids['theme-toggle'].handlers.click();
assert(['light','dark'].includes(root.getAttribute('data-theme')));
ids['drawer-open-btn'].handlers.click();
assert.strictEqual(ids['mobile-nav-drawer'].hidden, false);
ids['drawer-close-btn'].handlers.click();
assert.strictEqual(ids['mobile-nav-drawer'].hidden, true);
console.log('Local assets, theme fallback and navigation checks passed.');
