'use strict';
// ================= 1.13: Hızlı Not kaldırıldı -> tek tür "Belge" (serbest akış / sayfa düzeni) =================
(()=>{
// 'yazi' modu artık yok: atanırsa 'belge' olur
{let m=view.mode;Object.defineProperty(view,'mode',{get:()=>m,set:v=>{m=(v==='yazi')?'belge':v},enumerable:true,configurable:true})}
// veri taşıma
const n0=normalize;
normalize=function(){
 if(S&&Array.isArray(S.pages)&&!S.mig113){S.pages.forEach(p=>{if(p.kind==='belge'&&!(p.doc&&p.doc.mode))p.doc=Object.assign({},p.doc,{mode:'a4'})});S.mig113=1}
 n0();
 S.pages.forEach(p=>{if(p.kind==='not'||!p.kind)p.kind='belge';if(p.kind==='belge'&&!(p.doc&&p.doc.mode))p.doc=Object.assign({},p.doc,{mode:'ser'})});
};
window.__migrate113=()=>{S.pages.forEach(p=>{if(p.kind==='not'){p.kind='belge';if(!(p.doc&&p.doc.mode))p.doc=Object.assign({},p.doc,{mode:'ser'})}})};
document.head.append(el('style',{textContent:`

body.belge.hizli #scroll{background:var(--bg)}
body.belge.hizli #sheet{max-width:920px;padding:34px 40px 48px 84px;border-radius:6px 6px 16px 16px;position:relative;margin-top:10px;
 background-color:var(--pad);background-image:linear-gradient(90deg,transparent 62px,#d9606055 62px,#d9606055 64px,transparent 64px),repeating-linear-gradient(transparent 0,transparent 31px,var(--rule) 31px,var(--rule) 32px);background-attachment:local;background-position:0 12px}
body.belge.hizli #sheet::before{content:'';position:absolute;top:-12px;left:20px;right:20px;height:22px;background:radial-gradient(circle at 10px 11px,var(--ink) 4px,transparent 5px) 0 0/30px 22px repeat-x;opacity:.55;pointer-events:none}
body.belge.hizli #title{font-size:22px;font-weight:700;height:32px;padding:0}
body.belge.hizli #tags{height:32px;padding:0;font-size:13px}
body.belge.hizli #editor{line-height:32px;font-size:16.5px;min-height:520px;font-family:var(--ed-font,inherit)}
body.belge.hizli #editor p,body.belge.hizli #editor ul,body.belge.hizli #editor ol,body.belge.hizli #editor h1,body.belge.hizli #editor h2,body.belge.hizli #editor h3{margin:0}
body.belge.hizli #editor h1,body.belge.hizli #editor h2,body.belge.hizli #editor h3{line-height:32px;font-size:19px}
body.belge.hizli #editor ul,body.belge.hizli #editor ol{padding-left:24px}
body.belge.hizli #editor li.todo{list-style:none;margin-left:-22px}
body.belge.hizli #editor td{padding:0 8px}
body.belge.hizli #editor{font-family:var(--ed-font,inherit)}
body.belge.hizli #links{margin-top:34px}
#ribbon .rbody .hq{display:inline-flex;gap:3px;align-items:center}
`}));

// Lucide kütüphanesi: bilinmeyen simge adları için yedek
{let LU=null;const old=svg;fetch('lib/lucide.json').then(r=>r.json()).then(j=>{LU=j.i||{};window.__LU=LU}).catch(()=>{});
 const has=h=>typeof h==='string'&&/<(path|circle|rect|line|polyline|polygon|ellipse|text)/.test(h);
 svg=function(n){const h=old(n);if(has(h)||!LU)return h;const k=LU[n]||LU[String(n).replace(/-2$/,'')];return k?`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-n="${n}" aria-hidden="true">${k}</svg>`:h}}
// şerit tek satır, yatay kaydırmalı
document.head.append(el('style',{textContent:`
#ribbon .rbody{flex-wrap:nowrap!important;overflow-x:auto;overflow-y:hidden;scrollbar-width:thin;min-height:44px}
#ribbon .rbody>*{flex:none}#ribbon .grp{flex-wrap:nowrap!important}
#ribbon .rtabs{overflow-x:auto;scrollbar-width:none}#ribbon .rtabs button{white-space:nowrap;flex:none}#ribbon .rtabs .stat{white-space:nowrap}
#ribbon .rbody .cl:first-child{font-size:11px;opacity:.7}
`}));
$('#ribbon').addEventListener('wheel',e=>{const b=e.target.closest('.rbody');if(b&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){b.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
// Başlık: bölüm düğmesi
{const b=$('#modes [data-mode=belge]');if(b){b.textContent='Belge';b.title='Notlar ve belgeler: serbest akış ya da A4 sayfa düzeni'}}
})();
