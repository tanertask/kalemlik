// ===== 1.9b: sade ana sayfa, kur takibi (TL–Dolar), masaüstü iğnesi kişiselleştirme =====
document.head.append(el('style',{textContent:`
body.homeMin #list,body.homeMin #g-list,body.homeMin #info,body.homeMin #g-info,body.homeMin #rail,body.homeMin #dock,body.homeMin #stickies,body.homeMin #split{display:none!important}
body.homeMin #col{max-width:none!important;width:100%!important;flex:1!important}
#fxw{position:fixed;inset:0;z-index:250;background:var(--bg);display:flex;flex-direction:column;color:var(--ink)}
#fxw .tb{display:flex;gap:8px;align-items:center;padding:10px 14px;background:var(--panel);border-bottom:1px solid var(--line);flex-wrap:wrap}
#fxw .bd{flex:1;overflow:auto;padding:16px;display:grid;gap:14px;grid-template-columns:minmax(300px,420px) 1fr;align-content:start}
#fxw .card{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:14px}
#fxw .big{font-size:40px;font-weight:800;letter-spacing:-1px}
#fxw table{width:100%;border-collapse:collapse;font-size:13px}#fxw td,#fxw th{padding:4px 6px;border-bottom:1px solid var(--line);text-align:left}
#fxw input{background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:6px 8px}
@media(max-width:800px){#fxw .bd{grid-template-columns:1fr}}
`}));
{const o=show;show=function(){document.body.classList.toggle('homeMin',view.mode==='ana');return o.apply(this,arguments)}}
// ---- kur takibi ----
const FX=()=>(S.fx=S.fx||{rows:[],alert:{}},S.fx.rows=S.fx.rows||[],S.fx.alert=S.fx.alert||{},S.fx);
const fxToday=()=>new Date().toISOString().slice(0,10);
async function fxFetch(){
 const srcs=[async()=>{const j=await (await fetch('https://open.er-api.com/v6/latest/USD')).json();return j.rates&&j.rates.TRY},
  async()=>{const j=await (await fetch('https://api.frankfurter.app/latest?from=USD&to=TRY')).json();return j.rates&&j.rates.TRY},
  async()=>{const j=await (await fetch('https://api.exchangerate.host/latest?base=USD&symbols=TRY')).json();return j.rates&&j.rates.TRY}];
 for(const f of srcs){try{const v=await f();if(v>0)return +(+v).toFixed(4)}catch(e){}}return null}
function fxAdd(rate,src){const f=FX(),d=fxToday(),r=f.rows.find(x=>x.d===d&&x.src===src);if(r){r.v=rate;r.t=Date.now()}else f.rows.push({d,v:rate,src,t:Date.now()});f.rows.sort((a,b)=>a.t-b.t);if(f.rows.length>2000)f.rows.splice(0,f.rows.length-2000);save()}
function fxSpark(rows){const W=520,H=150,p=14;if(rows.length<2)return el('p',{style:'color:var(--muted)',textContent:'Grafik için en az 2 kayıt gerekir.'});
 const v=rows.map(r=>r.v),mn=Math.min(...v),mx=Math.max(...v),sp=(mx-mn)||1;const pts=rows.map((r,i)=>[p+i*(W-2*p)/(rows.length-1),H-p-(r.v-mn)/sp*(H-2*p)]);
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.cssText='width:100%;height:auto';
 s.innerHTML=`<polyline fill="none" stroke="var(--blue)" stroke-width="2.5" points="${pts.map(q=>q.join(',')).join(' ')}"/>`+pts.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="3" fill="var(--blue)"/>`).join('')+`<text x="${p}" y="12" font-size="11" fill="currentColor">${mx.toFixed(2)}</text><text x="${p}" y="${H-2}" font-size="11" fill="currentColor">${mn.toFixed(2)}</text>`;return s}
function fxScreen(){document.getElementById('fxw')?.remove();const f=FX();const w=el('div',{id:'fxw'});document.body.append(w);
 const render=()=>{w.textContent='';const rows=f.rows,last=rows[rows.length-1],prev=rows[rows.length-2];
  const tb=el('div',{className:'tb'},el('b',{style:'font-size:18px',textContent:'💱 TL – Dolar takibi'}),btn('🔄 Güncel kuru getir',async()=>{toast('Kur alınıyor…');const v=await fxFetch();if(v){fxAdd(v,'otomatik');toast('1 USD = '+v+' ₺');render();chk()}else toast('Kur alınamadı (internet gerekir). Elle girebilirsiniz.')}),el('span',{className:'sp',style:'flex:1'}),btn('Kapat',()=>w.remove()));
  const bd=el('div',{className:'bd'});
  const ch=last&&prev?((last.v-prev.v)/prev.v*100):0;
  const c1=el('div',{className:'card'},el('div',{style:'color:var(--muted)',textContent:'1 USD ='}),el('div',{className:'big',textContent:last?last.v.toFixed(4)+' ₺':'—'}),el('div',{style:'color:'+(ch>=0?'#2a9d4a':'#d33'),textContent:last&&prev?(ch>=0?'▲ ':'▼ ')+Math.abs(ch).toFixed(2)+'% (önceki kayda göre)':''}),el('small',{style:'color:var(--muted)',textContent:last?'Son kayıt: '+new Date(last.t).toLocaleString('tr-TR')+' · '+last.src:'Henüz kayıt yok'}));
  const man=el('input',{type:'number',step:'0.0001',placeholder:'Elle kur (₺)',style:'width:140px'});
  const c2=el('div',{className:'card'},el('b',{textContent:'Elle kayıt'}),el('p',{},man,' ',btn('Kaydet',()=>{const v=+man.value;if(v>0){fxAdd(v,'elle');render();chk()}})));
  const usd=el('input',{type:'number',placeholder:'Dolar',style:'width:120px'}),tl=el('input',{type:'number',placeholder:'TL',style:'width:140px'});
  usd.oninput=()=>{if(last)tl.value=(+usd.value*last.v).toFixed(2)};tl.oninput=()=>{if(last)usd.value=(+tl.value/last.v).toFixed(2)};
  const c3=el('div',{className:'card'},el('b',{textContent:'Çevirici'}),el('p',{},usd,' $ ⇄ ',tl,' ₺'));
  const hi=el('input',{type:'number',step:'0.01',placeholder:'Üst',value:f.alert.hi||'',style:'width:100px'}),lo=el('input',{type:'number',step:'0.01',placeholder:'Alt',value:f.alert.lo||'',style:'width:100px'});
  const c4=el('div',{className:'card'},el('b',{textContent:'🔔 Uyarı eşiği'}),el('p',{},'Kur ',hi,' ₺ üstüne çıkarsa / ',lo,' ₺ altına inerse bildir ',btn('Kaydet',()=>{f.alert={hi:+hi.value||0,lo:+lo.value||0};save();toast('Uyarı kaydedildi.')})),
   el('p',{},btn('📅 Ajandaya günlük kur kontrolü ekle',()=>{S.events=S.events||[];S.events.push({id:uid(),title:'💱 Dolar kurunu kontrol et',date:fxToday(),time:'09:00',remind:true});save();toast('Ajandaya eklendi.')})));
  const left=el('div',{style:'display:grid;gap:14px;align-content:start'},c1,c2,c3,c4);
  const win=rows.slice(-60);const t=el('table',{},el('tr',{},el('th',{textContent:'Tarih'}),el('th',{textContent:'1 USD (₺)'}),el('th',{textContent:'Kaynak'}),el('th',{textContent:''})));
  [...rows].reverse().slice(0,80).forEach(r=>t.append(el('tr',{},el('td',{textContent:new Date(r.t).toLocaleString('tr-TR')}),el('td',{textContent:r.v.toFixed(4)}),el('td',{textContent:r.src}),el('td',{},el('button',{textContent:'✕',title:'Kaydı sil',style:'border:0;background:none;color:var(--muted)',onclick:()=>{f.rows=f.rows.filter(x=>x!==r);save();render()}})))));
  const stats=rows.length?`En düşük ${Math.min(...rows.map(r=>r.v)).toFixed(4)} · en yüksek ${Math.max(...rows.map(r=>r.v)).toFixed(4)} · ortalama ${(rows.reduce((a,r)=>a+r.v,0)/rows.length).toFixed(4)}`:'';
  const right=el('div',{style:'display:grid;gap:14px;align-content:start'},el('div',{className:'card'},el('b',{textContent:'Kur geçmişi'}),fxSpark(win),el('small',{style:'color:var(--muted)',textContent:stats}),el('p',{},btn('CSV indir',()=>{const a=el('a',{href:URL.createObjectURL(new Blob(['tarih;kur;kaynak\n'+rows.map(r=>new Date(r.t).toISOString()+';'+r.v+';'+r.src).join('\n')],{type:'text/csv'})),download:'dolar-kuru.csv'});a.click()}),' ',btn('Geçmişi temizle',()=>{if(confirm('Tüm kur geçmişi silinsin mi?')){f.rows=[];save();render()}}))),el('div',{className:'card',style:'max-height:360px;overflow:auto'},t));
  bd.append(left,right);w.append(tb,bd)};
 const chk=()=>{const r=f.rows[f.rows.length-1];if(!r)return;if(f.alert.hi&&r.v>=f.alert.hi)toast('💱 Dolar '+r.v+' ₺ — üst eşik aşıldı');if(f.alert.lo&&r.v<=f.alert.lo)toast('💱 Dolar '+r.v+' ₺ — alt eşiğin altında')};
 render()}
window.fxScreen=fxScreen;
{const o=renderAgenda;renderAgenda=function(){o.apply(this,arguments);const t=document.querySelector('#agenda .tools');if(t&&!t.querySelector('[data-fx]')){const b=btn('💱 TL–Dolar',fxScreen,'Kur takibi');b.dataset.fx=1;t.append(b)}}}
// otomatik günlük kayıt (çevrimiçiyse)
setTimeout(async()=>{try{const f=FX(),l=f.rows[f.rows.length-1];if(!l||Date.now()-l.t>6*3600e3){const v=await fxFetch();if(v)fxAdd(v,'otomatik')}}catch(e){}},4000);
// ---- menü: sistem ----
{const o=MENUS['Sistem'];MENUS['Sistem']=()=>[...o(),['💱 TL–Dolar kur takibi',fxScreen],...(host?[['📌 Masaüstü iğnesini kişiselleştir…',()=>post({type:'pinStyle'})]]:[])]}
