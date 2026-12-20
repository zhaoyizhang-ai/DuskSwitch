'use strict';
const $ = id => document.getElementById(id);
const S = ADM.settings;
const msg = key => chrome.i18n.getMessage(key);
document.documentElement.lang = chrome.i18n.getUILanguage();
for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = msg(el.dataset.i18n);
for (const el of document.querySelectorAll('[data-aria]')) el.setAttribute('aria-label', msg(el.dataset.aria));
const media = matchMedia('(prefers-color-scheme:dark)');
let tab, host, prefs, refresh;
const states = {
  'already-dark':msg('alreadyDark'),
  'system-light':msg('systemLight'),
  'site-off':msg('siteOff'),
  'quirk-disabled':msg('skip'),
  off:msg('off'),
  contrast:msg('forcedColors'),
  starting:msg('checking'),
};
async function status(){
  if (!host) return;
  const info=await chrome.tabs.sendMessage(tab.id,{type:'adm:getStatus'},{frameId:0}).catch(()=>null);
  const active=info?.state==='active';
  $('status').dataset.on=String(active);
  $('status').textContent=active ? (prefs.sites[host]==='on'?msg('forced'):msg('active')) :
    (states[info?.reason] || msg('unavailable'));
}
function render(){
  $('system').textContent=media.matches?msg('sysDark'):msg('sysLight');
  $('host').textContent=host||msg('page');
  if(!host) $('status').textContent=msg('unsupported');
  for(const id of ['mode','depth','site']){
    const choice=id==='site' ? prefs.sites[host]||'auto' : prefs[id];
    for(const b of $(id).children){
      b.setAttribute('aria-pressed',String(choice===b.value));
      b.disabled=id==='site' && !host;
    }
  }
  $('contrast').checked=prefs.textContrast===7;
  const sites=Object.keys(prefs.sites).sort();
  $('count').textContent=String(sites.length);
  const rules=$('rules');
  rules.replaceChildren();
  if(!sites.length)rules.textContent=msg('noSites');
  for(const h of sites){
    const row=document.createElement('div'), name=document.createElement('span'), clear=document.createElement('button');
    row.className='rule';
    name.textContent=h;
    name.title=h;
    clear.textContent=msg('remove');
    clear.onclick=()=>save(s=>delete s.sites[h]);
    row.append(name,prefs.sites[h]==='off'?msg('original'):msg('force'),clear);
    rules.append(row);
  }
  clearTimeout(refresh);
  refresh=setTimeout(status,130);
}
async function save(change){
  change(prefs);
  render();
  await chrome.storage.local.set({settings:prefs});
}
async function init(){
  [tab]=await chrome.tabs.query({active:true,currentWindow:true});
  if (/^https?:/.test(tab?.url)) host=S.siteKey(new URL(tab.url).hostname);
  prefs=S.withDefaults((await chrome.storage.local.get('settings')).settings);
  for(const id of ['mode','depth','site']){
    $(id).onclick=e=>{
      if(e.target.tagName!=='BUTTON')return;
      const v=e.target.value;
      save(s=>{
        if(id!=='site')s[id]=v;
        else if(v==='auto')delete s.sites[host];
        else s.sites[host]=v;
      });
    };
  }
  $('contrast').onchange=()=>save(s=>s.textContrast=$('contrast').checked?7:4.5);
  const binding=(await chrome.commands.getAll()).find(c=>c.name==='toggle-site')?.shortcut;
  if(binding)$('key').textContent=binding;
  else document.querySelector('footer').hidden=true;
  media.onchange=render;
  chrome.storage.onChanged.addListener((changes,area)=>{
    if(area==='local'&&changes.settings){prefs=S.withDefaults(changes.settings.newValue);render()}
  });
  render();
}
init();
