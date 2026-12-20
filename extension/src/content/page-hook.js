// Notify the isolated style engine of CSSOM edits and late shadow roots.
// Only intercept these APIs during adaptation. Restore them on opt-out and
// never replace changes another script or extension made in the meantime.
(() => {
  'use strict';
  const undo = [];
  let pending = false;
  function signal() {
    if (pending) return;
    pending = true;
    queueMicrotask(() => {
      pending = false;
      if (undo.length) document.dispatchEvent(new Event('__adm_cssom'));
    });
  }
  function watch(proto, name, after = signal, field = 'value') {
    const d = Object.getOwnPropertyDescriptor(proto, name);
    if (!d?.configurable || typeof d[field] !== 'function') return;
    const wrapped = new Proxy(d[field], {
      apply(target, self, args) {
        const result = Reflect.apply(target, self, args);
        try { after(self, result); } catch { /* preserve caller semantics */ }
        return result;
      }
    });
    Object.defineProperty(proto, name, {...d, [field]:wrapped});
    undo.push(() => {
      const current = Object.getOwnPropertyDescriptor(proto, name);
      if (current?.configurable && current[field] === wrapped) {
        Object.defineProperty(proto, name, {...current, [field]:d[field]});
      }
    });
  }
  document.addEventListener('__muse_start', () => {
    if (undo.length) return;
    for (const name of ['insertRule','deleteRule','addRule','removeRule','replaceSync']) {
      watch(CSSStyleSheet.prototype, name);
    }
    watch(CSSStyleSheet.prototype, 'replace', (_, promise) => promise.then(signal, () => {}));
    if (typeof CSSGroupingRule !== 'undefined') {
      watch(CSSGroupingRule.prototype, 'insertRule');
      watch(CSSGroupingRule.prototype, 'deleteRule');
    }
    for (const proto of [Document.prototype, ShadowRoot.prototype]) {
      watch(proto, 'adoptedStyleSheets', signal, 'set');
    }
    watch(Element.prototype, 'attachShadow', host => host.dispatchEvent(new Event('__adm_shadow')));
  });
  document.addEventListener('__muse_stop', () => {
    while (undo.length) undo.pop()();
  });
})();
