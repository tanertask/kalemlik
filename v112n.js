// 1.12.2: sürüm, son konumu hatırlama, silinenler kutusu, ajandada Piyasa düğmesi
(function(){
const VER='1.12.2';window.KVER=VER;
// --- sürüm rozeti ---
{const b=document.querySelector('header b');if(b)b.title='Kalemlik '+VER;document.title='Kalemlik '+VER}
// --- kd kapanınca dönüş işlevi ---
document.addEventListener('close',e=>{if(e.target&&e.target.id==='kdlg'){const r=window.__ret;window.__ret=null;if(r)setTimeout(r,30)}},true);
// --- son konumu hatırla (yeniden yüklenirse aynı yere dön) ---
const SS=(k,v)=>{try{if(v===undefined)return JSON.parse(sessionStorage.getItem(k));sessionStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
let t0=null;const keep=()=>{clearTimeout(t0);t0=setTimeout(()=>SS('kl-last',{mode:view.mode,page:view.page,filter:view.filter,nb:view.nb}),300)};
{const o=setMode;setMode=function(){const r=o.apply(this,arguments);document.body.dataset.mode=view.mode;keep();return r}}
{const o=openPage;openPage=function(){const r=o.apply(this,arguments);keep();return r}}
setInterval(keep,4000);
{const o=start;start=function(){const last=SS('kl-last');o.apply(this,arguments);binSnap();
  if(last&&last.mode&&last.mode!=='ana'||(last&&last.filter&&last.filter!=='all')){try{if(last.filter)view.filter=last.filter;if(last.nb&&S.notebooks.some(n=>n.id===last.nb))view.nb=last.nb;setMode(last.mode);const p=S.pages.find(x=>x.id===last.page);if(p&&!p.deleted&&['yazi','belge','tuval'].includes(last.mode))openPage(p.id)}catch(e){}}}}
// --- silinenler kutusu: yapışkan not ve koleksiyon öğeleri ---
let sn={st:new Map(),lb:new Map()};
function binSnap(){sn={st:new Map((S.stickies||[]).map(x=>[x.id,x])),lb:new Map((S.lib||[]).map(x=>[x.id,x]))};S.bin=S.bin||[]}
function diff(){if(!S||!sn)return;S.bin=S.bin||[];const t=Date.now();
 const cs=new Set((S.stickies||[]).map(x=>x.id)),cl=new Set((S.lib||[]).map(x=>x.id));
 sn.st.forEach((v,id)=>{if(!cs.has(id)&&!S.bin.some(b=>b.id===id))S.bin.push({k:'st',id,it:v,t})});
 sn.lb.forEach((v,id)=>{if(!cl.has(id)&&!S.bin.some(b=>b.id===id))S.bin.push({k:'lb',id,it:v,t})});
 S.bin=S.bin.filter(b=>t-b.t<30*864e5).slice(-150);binSnapQuiet()}
function binSnapQuiet(){sn={st:new Map((S.stickies||[]).map(x=>[x.id,x])),lb:new Map((S.lib||[]).map(x=>[x.id,x]))}}
{const o=save;save=function(){try{diff()}catch(e){}return o.apply(this,arguments)}}
function binDialog(){kd(d=>{d.style.width='min(620px,96vw)';d.style.maxHeight='86vh';d.style.overflow='auto';d.append(el('h3',{textContent:'🗑 Silinen yapışkan notlar ve koleksiyon öğeleri'}),el('p',{style:'font-size:12px;color:var(--muted)',textContent:'30 gün saklanır. Not sayfaları için Çöp kutusu bölümünü kullanın.'}));
 const box=el('div');d.append(box);
 const draw=()=>{box.textContent='';const L=[...(S.bin||[])].reverse();if(!L.length)box.append(el('p',{textContent:'Silinmiş öğe yok.'}));
  L.forEach(b=>{const it=b.it,tt=b.k==='st'?'📌 '+((it.text||it.title||(it.rows&&it.rows[0]&&it.rows[0].text)||'Yapışkan not')+'').slice(0,60):'🔖 '+((it.title||it.url||'Koleksiyon öğesi')+'').slice(0,60);
   box.append(el('div',{style:'display:flex;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid var(--line)'},el('span',{style:'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap',textContent:tt}),el('small',{style:'color:var(--muted)',textContent:new Date(b.t).toLocaleDateString('tr-TR')}),btn('↩ Geri yükle',()=>{
    if(b.k==='st'){S.stickies.push(it);try{if(host)post({type:'upsertSticky',note:it})}catch(e){}try{if(host)post({type:'setStickies',list:S.stickies})}catch(e){}}else{S.lib.push(it)}
    S.bin=S.bin.filter(x=>x!==b);binSnapQuiet();save();toast('Geri yüklendi.');draw()})))});
  d.querySelector('.acts')||d.append(el('div',{className:'acts',style:'margin-top:10px'},btn('Kapat',closeKd)))};draw()})}
window.binDialog=binDialog;
// çöp kutusu çubuğuna düğme
{const o=renderList;renderList=function(){o.apply(this,arguments);if(view.filter!=='trash')return;const l=$('#list');if(!l||l.querySelector('.binb'))return;const b=btn('🗑 Silinen yapışkan not / koleksiyon…',binDialog);b.classList.add('binb');b.style.margin='6px 8px';l.insertBefore(b,l.firstChild)}}
// --- ajanda: Piyasa düğmesi “+ Görev”in yanında, her görünümde ---
function agPin(){const ag=document.getElementById('agenda');if(!ag||!ag.offsetParent&&!ag.getClientRects().length)return;
 const tb=ag.querySelector('.tools');if(!tb)return;tb.querySelectorAll('[data-fx]').forEach(x=>x.remove());
 if(tb.querySelector('.mkpin'))return;
 const gb=[...tb.querySelectorAll('button')].reverse().find(b=>/Görev/.test(b.textContent));
 const b=btn('📈 Piyasa',()=>marketScreen(),'Döviz, altın, kripto');b.classList.add('mkpin');
 if(gb)gb.after(b);else tb.append(b)}
new MutationObserver(()=>{try{agPin()}catch(e){}}).observe(document.body,{childList:true,subtree:true});
})();
