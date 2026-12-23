'use strict';
// ================= 1.13: Kırıntı -> KIVILCIM; mantar panoda açılır/kapanır post-it paneli =================
(()=>{
const COL=['#FFE680','#FFB5C2','#B8E6A1','#9FD8FF','#E3C6FF','#FFC999'];
const list=()=>S.sparks||(S.sparks=[]);
const hs=s=>{let h=0;for(const c of String(s))h=(h*131+c.charCodeAt(0))>>>0;return h};
function addSpark(text,todo){text=(typeof fixDates==='function'?fixDates(String(text).trim()):String(text).trim());if(!text)return null;
 const k={id:uid(),text,todo:!!todo,done:false,color:COL[list().length%COL.length],created:Date.now(),updated:Date.now()};list().unshift(k);save();renderSparks();return k}
// eski API: C# kısayolu (Ctrl+Alt+K) ve diğer yerler bunu çağırır
crumb=function(text){text=String(text||'').trim();if(!text)return'';const todo=text.startsWith('[]');addSpark(todo?text.slice(2).trim():text,todo);toast('Kıvılcım eklendi.');return 'Kıvılcımlar'};
crumbTarget=function(){return{id:'sparks',title:'⚡ Kıvılcımlar',html:''}};
askCrumb=async function(){const t=await ask('Yeni kıvılcım');if(t)crumb(t)};
// ---- panel ----
const panel=el('div',{id:'sparkPanel',hidden:true});
const tab=el('button',{id:'sparkTab',hidden:true,textContent:'⚡ Kıvılcımlar',title:'Kıvılcım panelini aç',onclick:()=>toggle(true)});
document.body.append(panel,tab);
document.head.append(el('style',{textContent:`
#sparkPanel{position:fixed;right:0;top:var(--spt,120px);bottom:0;width:min(330px,92vw);z-index:35;display:flex;flex-direction:column;background:linear-gradient(180deg,#00000014,#0000000a);backdrop-filter:blur(3px);border-left:1px solid #0003;box-shadow:-10px 0 28px #0003}
#sparkPanel .sh{display:flex;align-items:center;gap:6px;padding:8px 10px;background:var(--paper);border-bottom:1px solid var(--line)}
#sparkPanel .sh b{flex:1;font-size:14px}
#sparkPanel .sh button,#sparkPanel .sa button{padding:3px 8px;font-size:12px}
#sparkPanel .sa{display:flex;gap:6px;padding:8px 10px;background:var(--paper)}
#sparkPanel .sa input{flex:1;min-width:0}
#sparkPanel .sl{flex:1;overflow:auto;padding:14px 14px 40px;display:flex;flex-direction:column;gap:14px}
#sparkPanel .sn{position:relative;padding:14px 12px 10px;border-radius:2px 2px 2px 18px;color:#2b2415;font-family:Caveat,"Segoe Print","Comic Sans MS",cursive;font-size:19px;line-height:1.25;box-shadow:0 6px 12px #0000003d,0 1px 0 #fff6 inset;background-image:linear-gradient(180deg,#ffffff55,transparent 38%)}
#sparkPanel .sn::before{content:'';position:absolute;top:-7px;left:50%;width:46px;height:14px;margin-left:-23px;background:#ffffff88;box-shadow:0 1px 3px #0003;transform:rotate(-2deg)}
#sparkPanel .sn.done .st{text-decoration:line-through;opacity:.55}
#sparkPanel .sn .st{outline:none;white-space:pre-wrap;word-break:break-word;min-height:24px}
#sparkPanel .sn .sf{display:flex;align-items:center;gap:4px;margin-top:6px;font-family:Segoe UI,sans-serif;font-size:11px;opacity:.65}
#sparkPanel .sn .sf button{background:#0000001a;border:0;border-radius:6px;padding:1px 6px;font-size:11px;color:inherit;box-shadow:none}
#sparkPanel .sn .sf .sp{flex:1}
#sparkPanel .sn input[type=checkbox]{width:16px;height:16px;margin-right:6px;vertical-align:-2px}
#sparkPanel .none{color:#fff;text-align:center;padding:30px 12px;text-shadow:0 1px 3px #0008;font-size:13px}
#sparkTab{position:fixed;right:0;top:var(--spt,120px);z-index:35;writing-mode:vertical-rl;padding:12px 7px;border-radius:10px 0 0 10px;background:#FFE680;color:#2b2415;border:1px solid #0003;border-right:0;box-shadow:-4px 4px 12px #0003;font-weight:700;cursor:pointer}
`}));
const fmt=t=>new Date(t).toLocaleDateString(window.LANG==='en'?'en-US':'tr-TR',{day:'numeric',month:'short'});
function renderSparks(){panel.textContent='';const L=list(),open=L.filter(k=>!k.done).length;
 const inp=el('input',{placeholder:'Yeni kıvılcım… (Enter)  [] ile başlarsa yapılacak',onkeydown:e=>{if(e.key==='Enter'&&inp.value.trim()){const v=inp.value.trim();addSpark(v.startsWith('[]')?v.slice(2).trim():v,v.startsWith('[]'));inp.value='';inp.focus()}}});
 panel.append(el('div',{className:'sh'},el('b',{textContent:'⚡ Kıvılcımlar ('+open+')'}),btn('Biten sil',()=>{const n=L.filter(k=>k.done).length;if(!n)return toast('Biten kıvılcım yok.');S.sparks=L.filter(k=>!k.done);save();renderSparks()},'İşaretlenenleri sil'),btn('✕',()=>toggle(false),'Paneli kapat')),el('div',{className:'sa'},inp));
 const box=el('div',{className:'sl'});
 if(!L.length)box.append(el('div',{className:'none',textContent:'Henüz kıvılcım yok. Aklına geleni yukarıya yaz; Ctrl+Alt+K ile masaüstünden de ekleyebilirsin.'}));
 L.forEach(k=>{const rot=((hs(k.id)%7)-3)*.7;
  const st=el('div',{className:'st',contentEditable:'true',textContent:k.text,spellcheck:false,onblur:()=>{const v=st.textContent.trim();if(v!==k.text){k.text=v;k.updated=Date.now();save()}},onkeydown:e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();st.blur()}}});
  const n=el('div',{className:'sn'+(k.done?' done':''),style:`background-color:${k.color||COL[0]};transform:rotate(${rot}deg)`});
  const top=el('div',{});if(k.todo){const c=el('input',{type:'checkbox',checked:!!k.done,onchange:()=>{k.done=c.checked;k.updated=Date.now();save();renderSparks()}});top.append(c)}
  top.append(st);
  n.append(top,el('div',{className:'sf'},el('span',{textContent:fmt(k.created||Date.now())}),el('span',{className:'sp'}),
   btn(k.todo?'☐→●':'●→☐',()=>{k.todo=!k.todo;k.updated=Date.now();save();renderSparks()},'Yapılacak işaretini aç/kapat'),
   btn('🎨',()=>{k.color=COL[(COL.indexOf(k.color)+1)%COL.length];k.updated=Date.now();save();renderSparks()},'Rengi değiştir'),
   btn('📌',()=>{newNote({hidden:true,text:k.text,color:k.color});S.sparks=list().filter(x=>x!==k);save();renderSparks();if(view.mode==='pano')renderCork();toast('Panoya yapışkan not olarak taşındı.')},'Panoya yapışkan not yap'),
   btn('✓ Görev',()=>{S.tasks.push({id:uid(),title:k.text,status:'todo',due:''});S.sparks=list().filter(x=>x!==k);save();renderSparks();toast('Görevlere taşındı.')},'Göreve çevir'),
   btn('🗑',()=>{S.sparks=list().filter(x=>x!==k);save();renderSparks()},'Sil')));
  box.append(n)});
 panel.append(box)}
function toggle(v){S.ui.sparkOpen=v;save();vis()}
function vis(){const on=view.mode==='pano',open=!!S.ui.sparkOpen;
 const c=$('#cork');const top=c&&!c.hidden?Math.max(0,Math.round(c.getBoundingClientRect().top)):120;document.documentElement.style.setProperty('--spt',top+'px');
 panel.hidden=!(on&&open);tab.hidden=!(on&&!open);if(on&&open)renderSparks()}
{const s0=show;show=function(){s0();vis()}}
{const rc0=renderCork;renderCork=function(){rc0();const t=$('#cork .tools');if(t&&!t.querySelector('.sparkbtn')){const b=btn('⚡ Kıvılcımlar ('+list().filter(k=>!k.done).length+')',()=>toggle(!S.ui.sparkOpen),'Kıvılcım panelini aç / kapat');b.classList.add('sparkbtn');const sp=t.querySelector('.sp');t.insertBefore(b,sp||null)}};MODES.pano[1]=renderCork}
// eski kırıntı maddelerini kıvılcıma taşı (bir kez)
function migrate(){if(S.sparkMig)return;let n=0;
 S.pages.forEach(p=>{if(p.deleted||p.enc||!p.html||!/class="kr"/.test(p.html))return;const body=document.createElement('div');body.innerHTML=p.html;
  body.querySelectorAll('ul.kr').forEach(ul=>{[...ul.children].forEach(li=>{const todo=li.classList.contains('todo'),t=li.textContent.replace(/\u00a0/g,' ').trim();if(t){list().push({id:uid(),text:t,todo,done:!!li.querySelector('input:checked'),color:COL[n%COL.length],created:p.updated||Date.now(),updated:Date.now()});n++}});ul.remove()});
  const rest=body.textContent.replace(/\u00a0/g,' ').trim();p.html=body.innerHTML||'<p><br></p>';if(!rest&&p.title==='Hızlı Notlar'&&!body.querySelector('img,table,audio'))p.deleted=Date.now();p.updated=Date.now()});
 S.sparkMig=1;save();if(n)setTimeout(()=>toast(n+' eski kırıntı, Kıvılcımlar paneline taşındı.'),1200)}
{const st0=start;start=function(){st0();try{migrate()}catch(e){console.error(e)}}}
window.addSpark=addSpark;window.renderSparks=renderSparks;
})();
document.head.append(el('style',{textContent:`@media(max-width:820px){#sparkPanel{top:max(var(--spt,120px),100px);bottom:62px}#sparkTab{top:max(var(--spt,120px),130px);bottom:auto}}`}));
