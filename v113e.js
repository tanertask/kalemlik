'use strict';
// ================= 1.13: Dil paketi (TR / EN) =================
(()=>{
const lang=()=>{try{if(typeof S!=='undefined'&&S&&S.ui&&S.ui.lang)return S.ui.lang}catch(e){}return localStorage.getItem('kl-lang')||'tr'};
window.LANG=lang();
window.setLang=function(l){S.ui.lang=l;try{localStorage.setItem('kl-lang',l)}catch(e){}save();setTimeout(()=>location.reload(),150)};
window.__renderLang=function(b){b.textContent='';b.append(el('h4',{textContent:'Arayüz dili / Interface language',style:'margin:4px 0 8px'}));
 [['tr','Türkçe'],['en','English']].forEach(([k,n])=>{const x=btn((lang()===k?'● ':'○ ')+n,()=>{if(lang()!==k)setLang(k)});x.style.marginRight='8px';b.append(x)});
 b.append(el('p',{style:'color:var(--muted);font-size:13px;margin-top:12px',textContent:'Dil değişince uygulama yeniden yüklenir. English: the app reloads when the language changes. Yeni dil eklemek için lang-xx.js dosyası yeterlidir; çevrilmemiş metinler Türkçe kalır. (To add a language, one lang-xx.js file is enough; untranslated text stays Turkish.)'}))};
if(lang()!=='en'){document.documentElement.lang='tr';return}
document.documentElement.lang='en';
const s=document.createElement('script');s.src='lang-en.js?v=1.13';
s.onload=()=>{const D=window.LANG_EN||{},RX=window.LANG_EN_RX||[];
 const one=t=>{if(t==null)return t;const m=String(t).match(/^(\s*)([\s\S]*?)(\s*)$/),core=m[2];if(!core)return t;let r=D[core];
  if(r==null){const mm=core.match(/^([^\p{L}\p{N}]+)([\s\S]+)$/u);if(mm&&D[mm[2]]!=null)r=mm[1]+D[mm[2]]}
  if(r==null){for(const [re,rep] of RX){if(re.test(core)){r=core.replace(re,rep);break}}}
  return r==null?t:m[1]+r+m[3]};
 const skip=n=>{const e=n.nodeType===1?n:n.parentElement;return !e||e.closest('#editor,[contenteditable="true"],textarea,#title,script,style,.st,.ktext,code,pre')};
 const ATT=['title','placeholder','aria-label','alt'];
 const doNode=n=>{if(n.nodeType===3){if(skip(n))return;const v=one(n.data);if(v!==n.data)n.data=v}else if(n.nodeType===1){if(n.closest&&n.closest('#editor'))return;ATT.forEach(a=>{if(n.hasAttribute&&n.hasAttribute(a)){const v=n.getAttribute(a),r=one(v);if(r!==v)n.setAttribute(a,r)}});if(n.tagName==='OPTION'||true){for(const c of n.childNodes)doNode(c)}}};
 doNode(document.body);doNode(document.head.querySelector('title')||document.body);document.title=one(document.title);
 const mo=new MutationObserver(ms=>{mo.disconnect();try{ms.forEach(m=>{if(m.type==='characterData'){if(!skip(m.target)){const v=one(m.target.data);if(v!==m.target.data)m.target.data=v}}else if(m.type==='attributes'){const v=m.target.getAttribute(m.attributeName),r=one(v);if(r!==v)m.target.setAttribute(m.attributeName,r)}else m.addedNodes.forEach(doNode)})}finally{mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATT})}});
 mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATT});
 window.__tr=one};
document.head.append(s);
})();
