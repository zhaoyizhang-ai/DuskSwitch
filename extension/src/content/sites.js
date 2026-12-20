// Small, reversible fixes for common services. Applied in screen media only.
globalThis.ADM.siteCSS = () => {
  const h = location.hostname;
  if (h === 'scholar.google.com') return `
    html body img#gs_hdr_hp_lgo[src*="scholar_logo"]{filter:invert(.94) hue-rotate(180deg)!important}
  `;
  if (h === 'www.overleaf.com' || h === 'overleaf.com') return `
    html body section.cookie-banner{background:#27292e!important;color:#e8edf3!important;border-color:#474b51!important}
    html body section.cookie-banner :is(p,span){color:#e8edf3!important}
    html body section.cookie-banner a{color:#9ac7ff!important}
    html body section.cookie-banner button:not(.btn-primary){color:#c1e0ff!important;background:#333943!important}
    html body section.cookie-banner button.btn-primary{color:#fff!important;background:#087243!important}
    header .navbar-brand img,header .navbar-brand svg{filter:brightness(1.65)}
  `;
  return '';
};
