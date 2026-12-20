// Read settings while the other content scripts are being parsed. Hold the
// browser's white canvas only until we can inspect the author's own colors.
(() => {
  if (!/html/i.test(document.contentType || '')) return;
  const settings = chrome.storage.local.get('settings').catch(() => ({}));
  let sheet;
  function release() {
    if (!sheet) return;
    sheet.disabled = true;
    const i = document.adoptedStyleSheets.indexOf(sheet);
    if (i >= 0) document.adoptedStyleSheets.splice(i,1);
    sheet = null;
  }
  globalThis.admStart = {settings,release};
  if (window.top !== window || !matchMedia('(prefers-color-scheme: dark) and (forced-colors: none)').matches) return;
  settings.then(({settings: s}) => {
    if (s?.mode === 'off' || s?.sites?.[location.hostname] === 'off') release();
  });
  sheet = new CSSStyleSheet();
  sheet.replaceSync('@media screen{html,body{background-color:#1e1e1e!important;color:#eee!important}}');
  document.adoptedStyleSheets.push(sheet);
  setTimeout(release, 500);
})();
