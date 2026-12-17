/* A fixed icon system; icons do not depend on platform text glyphs. */
'use strict';
function browserIcon(name){
 const shapes={
 back:'<circle cx="12" cy="12" r="10" fill="url(#bgreen)" stroke="#487643"/><path d="M14 6L7 12l7 6v-4h5v-4h-5z" fill="#fff" stroke="#edf6e8" stroke-width=".5"/>',
 forward:'<circle cx="12" cy="12" r="10" fill="url(#bgreen)" stroke="#487643"/><path d="M10 6l7 6-7 6v-4H5v-4h5z" fill="#fff"/>',
 refresh:'<path d="M6 4h10l4 4v14H5V4z" fill="#f8fbff" stroke="#7f9eb6"/><path d="M16 4v5h5" fill="#d1e4f1" stroke="#7f9eb6"/><path d="M17 12a5 5 0 1 0 0 6" fill="none" stroke="#278149" stroke-width="2.3"/><path d="M13 10h5v5z" fill="#278149"/>',
 home:'<path d="M4 12L12 4l8 8" fill="#d87a3e" stroke="#955829" stroke-width="2"/><path d="M6 11v10h12V11l-6-6z" fill="#f5e5bd" stroke="#a88d5d"/><path d="M10 14h5v7h-5z" fill="#85acc0" stroke="#527c90"/>',
 go:'<path d="M3 6h10V3l8 9-8 9v-4H3z" fill="url(#bgreen)" stroke="#4c783c"/>',
 star:'<path d="M12 2l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#efbd42" stroke="#a78631"/>',
 page:'<path d="M5 2h10l5 5v15H5z" fill="#fff" stroke="#7d9cb4"/><path d="M15 2v6h5M8 11h9M8 14h9M8 17h7" fill="none" stroke="#76a3c1"/>',
 window:'<rect x="3" y="4" width="18" height="16" rx="1" fill="#f8fafc" stroke="#436a99"/><path d="M3 7h18" stroke="#2863a1" stroke-width="3"/><path d="M6 11h5v6H6zM13 11h5m-5 3h5m-5 3h5" fill="none" stroke="#87a2b3"/>',
 close:'<path d="M7 7l10 10M17 7L7 17" stroke="currentColor" stroke-width="2"/>',
 browser:'<ellipse cx="12" cy="12" rx="9" ry="9" fill="#2172b6"/><path d="M5 12h13M12 3C7 8 7 16 12 21M12 3c5 5 5 13 0 18M4 8h16M4 16h16" fill="none" stroke="#d4ecff" stroke-width="1"/><path d="M2 18Q9 4 23 7" fill="none" stroke="#e8ba48" stroke-width="2"/>'
 };
 return `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><defs><linearGradient id="bgreen" x2="0" y2="1"><stop stop-color="#b5d78c"/><stop offset=".5" stop-color="#73aa48"/><stop offset="1" stop-color="#548533"/></linearGradient></defs>${shapes[name]||shapes.page}</svg>`;
}
function mountBrowser(){
 const chip=document.getElementById('browser-minimized');if(chip)document.body.append(chip);
 for(const [id,name] of [['btn-back','back'],['btn-forward','forward'],['btn-refresh','refresh'],['btn-home','home'],['mobile-back','back']]){
  const b=document.getElementById(id);if(b)b.innerHTML=browserIcon(name);
 }
 for(const e of document.querySelectorAll('.browser-caption-icon,.tb-address-mark'))e.innerHTML=browserIcon('browser');
 const go=document.querySelector('.tb-go');if(go)go.innerHTML=browserIcon('go');
 const star=document.querySelector('.browser-menu-star');if(star)star.innerHTML=browserIcon('star');
 const sites=document.getElementById('btn-sites');if(sites){sites.innerHTML=browserIcon('window')+'<span>站点</span>';sites.title='打开已发现站点';sites.setAttribute('aria-label','打开站点列表');}
}
