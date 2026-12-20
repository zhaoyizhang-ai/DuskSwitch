// Local policy. Site choices are scoped to the exact hostname.
(function (root) {
  'use strict';
  const ADM = root.ADM || (root.ADM = {});

  const DEFAULTS = Object.freeze({
    mode: 'system', // 'system' (only when OS/browser is dark) | 'always' | 'off'
    depth: 'standard', // 'soft' | 'standard' | 'deep' | 'oled'
    textContrast: 4.5, // WCAG target Safari aims for; 7 = AAA
    images: true, // invert simple black-and-white logos, adapt SVG icons
    hairlines: true, // keep surface separation visible
    canvasIslands: true, // keep a light backdrop behind transparent <canvas> charts
    sites: {}, // siteKey -> 'on' | 'off'
    quirks: {}, // siteKey -> { disable?: true, forceInvert?: 'sel', preserve?: 'sel' }
  });

  // Conservative built-ins: apps that paint into <canvas> or already ship a
  // dark theme without declaring `color-scheme`. Users can override any of
  // these from the toolbar popup.
  const BUILTIN_QUIRKS = Object.freeze({
    'docs.google.com': { disable: true, note: 'Docs and Sheets render into canvas' },
    'figma.com': { disable: true, note: 'Canvas/WebGL app with its own theme' },
  });

  function siteKey(hostname) {
    return String(hostname || '').toLowerCase();
  }

  // Find the most specific entry for a host in a domain-keyed map
  // ("a.b.example.com" matches "b.example.com" and "example.com").
  function lookup(map, host) {
    if (!map) return undefined;
    let h = siteKey(host);
    while (h) {
      if (Object.prototype.hasOwnProperty.call(map, h)) return map[h];
      const dot = h.indexOf('.');
      if (dot === -1) break;
      h = h.slice(dot + 1);
    }
    return undefined;
  }

  function quirksFor(settings, host) {
    const builtin = lookup(BUILTIN_QUIRKS, host) || {};
    const user = lookup(settings.quirks, host) || {};
    return {
      disable: user.disable !== undefined ? !!user.disable : !!builtin.disable,
      forceInvert: [builtin.forceInvert, user.forceInvert].filter(Boolean).join(', '),
      preserve: [builtin.preserve, user.preserve].filter(Boolean).join(', '),
    };
  }

  function policy(settings, host, systemDark) {
    const site = settings.sites[siteKey(host)];
    const deny = reason => ({allowed:false, reason});
    if (settings.mode === 'off') return deny('off');
    if (site === 'off') return deny('site-off');
    if (site === 'on') return {allowed:true, wanted:true, force:true};
    if (settings.mode === 'system' && !systemDark) return deny('system-light');
    if (quirksFor(settings, host).disable) return deny('quirk-disabled');
    return {allowed:true, wanted:true, force:false};
  }

  function withDefaults(stored) {
    const out = { ...DEFAULTS, ...(stored || {}) };
    for (const k of ['sites', 'quirks']) out[k] = { ...(stored && stored[k]) };
    return out;
  }

  ADM.settings = { DEFAULTS, BUILTIN_QUIRKS, siteKey, lookup, quirksFor, policy, withDefaults };
})(typeof globalThis !== 'undefined' ? globalThis : self);
