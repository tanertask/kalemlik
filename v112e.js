// 1.12 C: Piyasa paneli geliştirmeleri: detay grafik (7g/30g/1y), favoriler, karşılaştırma, portföy
(function(){
const COL=['#2F5BD0','#E8590C','#2B8A3E','#B23AA8','#C99700'];
const day=ms=>new Date(ms).toISOString().slice(0,10);
const RG=[['7g',7],['30g',30],['1y',365]];
async function ext(i,days){const m=MK();m.ext=m.ext||{};const key=i.id+':'+days,c=m.ext[key];if(c&&Date.now()-c.t<6*3600e3)return c.d;
 let d=null;try{
  if(i.kind==='fx'){const j=await jget(`https://api.frankfurter.app/${day(Date.now()-days*864e5)}..?from=${i.a}&to=${i.b}`);d=Object.entries(j.rates||{}).map(([k,v])=>({t:Date.parse(k),v:v[i.b]}))}
  else if(i.kind==='crypto'&&GECKO[i.a]){const j=await jget(`https://api.coingecko.com/api/v3/coins/${GECKO[i.a]}/market_chart?vs_currency=${i.b.toLowerCase()}&days=${days}`);d=(j.prices||[]).map(([t,v])=>({t,v}))}
 }catch(e){}
 if(d&&d.length>1){m.ext[key]={t:Date.now(),d};try{save()}catch(e){}return d}return c?c.d:null}
async function series(i,days){const own=(MK().hist[i.id]||[]).filter(p=>p.t>=Date.now()-days*864e5);const e=await ext(i,days);
 if(e&&e.length>1){const last=i.last!=null?[{t:i.lt||Date.now(),v:i.last}]:[];return [...e,...last]}return own}
function chart(lines,w=720,h=260){const pad=34;const all=lines.flatMap(l=>l.pts);if(all.length<2)return el('p',{style:'color:var(--muted)',textContent:'Bu aralık için yeterli veri yok. İnternet bağlıyken “Yenile” yaptıkça kendi geçmişiniz birikir; döviz ve kripto için geçmiş otomatik çekilir.'});
 const t0=Math.min(...all.map(p=>p.t)),t1=Math.max(...all.map(p=>p.t)),lo=Math.min(...all.map(p=>p.v)),hi=Math.max(...all.map(p=>p.v)),sp=(hi-lo)||Math.abs(hi)*.01||1;
 const X=t=>pad+(t-t0)/((t1-t0)||1)*(w-pad-8),Y=v=>h-pad-(v-lo)/sp*(h-pad-12);
 let s=`<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;background:var(--panel);border:1px solid var(--line);border-radius:12px">`;
 for(let k=0;k<=4;k++){const v=lo+sp*k/4,y=Y(v);s+=`<line x1="${pad}" x2="${w-8}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".12"/><text x="3" y="${y+4}" font-size="10" fill="currentColor" opacity=".6">${v.toLocaleString('tr-TR',{maximumFractionDigits:v>=100?1:3})}</text>`}
 s+=`<text x="${pad}" y="${h-10}" font-size="10" fill="currentColor" opacity=".6">${new Date(t0).toLocaleDateString('tr-TR')}</text><text x="${w-8}" y="${h-10}" font-size="10" text-anchor="end" fill="currentColor" opacity=".6">${new Date(t1).toLocaleDateString('tr-TR')}</text>`;
 lines.forEach(l=>{if(l.pts.length>1)s+=`<polyline fill="none" stroke="${l.c}" stroke-width="2.2" stroke-linejoin="round" points="${l.pts.map(p=>X(p.t).toFixed(1)+','+Y(p.v).toFixed(1)).join(' ')}"/>`});
 s+='</svg>';const d=el('div');d.innerHTML=s;return d}
function detail(i,days=30){kd(dlg=>{dlg.style.width='min(780px,96vw)';const box=el('div');dlg.append(box);
 const draw=async rg=>{box.textContent='Yükleniyor…';const pts=await series(i,rg);box.textContent='';
  box.append(el('h3',{textContent:'📊 '+mkLabel(i)+' — '+mkFmt(i.last,i)}),el('div',{className:'acts'},...RG.map(([n,d])=>btn(n+(d===rg?' ●':''),()=>draw(d)))));
  box.append(chart([{c:COL[0],pts}]));
  if(pts.length>1){const f=pts[0].v,l=pts[pts.length-1].v,ch=(l-f)/f*100;box.append(el('p',{textContent:`Değişim: ${ch>=0?'▲':'▼'} ${Math.abs(ch).toFixed(2)}% · En düşük ${mkFmt(Math.min(...pts.map(p=>p.v)),i)} · En yüksek ${mkFmt(Math.max(...pts.map(p=>p.v)),i)}`}))}
  box.append(el('div',{className:'acts'},btn('Kapat',closeKd)))};draw(days)})}
function compare(){const m=MK();const sel=new Set(m.items.slice(0,2).map(i=>i.id));let rg=30;
 kd(dlg=>{dlg.style.width='min(800px,96vw)';const box=el('div');dlg.append(box);
  const draw=async()=>{box.textContent='Yükleniyor…';const items=m.items.filter(i=>sel.has(i.id));const ss=await Promise.all(items.map(i=>series(i,rg)));box.textContent='';
   box.append(el('h3',{textContent:'⚖ Karşılaştırma (başlangıca göre % değişim)'}),el('div',{className:'acts'},...RG.map(([n,d])=>btn(n+(d===rg?' ●':''),()=>{rg=d;draw()}))));
   box.append(el('div',{style:'display:flex;flex-wrap:wrap;gap:8px;margin:6px 0'},...m.items.map(i=>el('label',{style:'font-size:13px'},el('input',{type:'checkbox',checked:sel.has(i.id),onchange:e=>{e.target.checked?sel.add(i.id):sel.delete(i.id);draw()}}),' '+mkLabel(i)))));
   const lines=items.map((i,k)=>{const p=ss[k];const b=p.length?p[0].v:1;return{c:COL[k%COL.length],name:mkLabel(i),pts:p.map(x=>({t:x.t,v:(x.v-b)/b*100}))}});
   box.append(chart(lines),el('div',{style:'display:flex;gap:12px;flex-wrap:wrap;font-size:13px;margin-top:6px'},...lines.map(l=>el('span',{},el('b',{style:'color:'+l.c,textContent:'■ '}),l.name+(l.pts.length>1?' '+(l.pts[l.pts.length-1].v>=0?'+':'')+l.pts[l.pts.length-1].v.toFixed(2)+'%':'')))),el('div',{className:'acts'},btn('Kapat',closeKd)))};draw()})}
function toTry(cur){const m=MK();if(cur==='TRY')return 1;const f=(a,b)=>m.items.find(i=>i.a===a&&i.b===b&&i.last>0);let x=f(cur,'TRY');if(x)return x.last;const u=f('USD','TRY');const y=f(cur,'USD');if(y&&u)return y.last*u.last;if(cur==='USD'&&u)return u.last;return null}
function portfolio(){const m=MK();m.pf=m.pf||{};
 kd(dlg=>{dlg.style.width='min(620px,96vw)';const box=el('div');dlg.append(box);
  const draw=()=>{box.textContent='';box.append(el('h3',{textContent:'💼 Portföyüm'}),el('p',{style:'font-size:12px;color:var(--muted)',textContent:'Elinizdeki miktarları girin; toplam değer ₺ olarak hesaplanır. (USD için “USD/TRY”, altın için “Gram altın” gibi kalemlere miktar girin.)'}));
   let tot=0;const rows=m.items.map(i=>{const q=parseFloat(m.pf[i.id])||0;const unit=i.kind==='gram'?1:1;const px=i.last;const t=toTry(i.b);const val=q&&px&&t?q*px*t:0;tot+=val;
    return el('div',{style:'display:flex;gap:8px;align-items:center;margin:4px 0'},el('span',{style:'flex:1',textContent:mkLabel(i)}),el('input',{type:'number',step:'any',value:q||'',placeholder:'miktar',style:'width:110px',oninput:e=>{m.pf[i.id]=parseFloat(e.target.value)||0;save();tt.textContent=sum()}}),el('span',{style:'width:130px;text-align:right',textContent:val?val.toLocaleString('tr-TR',{maximumFractionDigits:0})+' ₺':''}))});
   const sum=()=>m.items.reduce((a,i)=>{const q=parseFloat(m.pf[i.id])||0,t=toTry(i.b);return a+(q&&i.last&&t?q*i.last*t:0)},0).toLocaleString('tr-TR',{maximumFractionDigits:0})+' ₺';
   const tt=el('b',{textContent:sum()});box.append(...rows,el('div',{style:'margin-top:10px;font-size:16px'},'Toplam: ',tt),el('div',{className:'acts'},btn('Kapat',()=>{closeKd();const w=document.getElementById('mkw');if(w)decorate2()})))};draw()})}
function decorate2(){const w=document.getElementById('mkw');if(!w)return;const m=MK();
 const tb=w.querySelector('.tb');if(tb&&!tb.querySelector('.m2')){const a=btn('⚖ Karşılaştır',compare),b=btn('💼 Portföy',portfolio);a.classList.add('m2');b.classList.add('m2');tb.insertBefore(a,tb.querySelector('span[style*="flex"]'));tb.insertBefore(b,tb.querySelector('span[style*="flex"]'))}
 const cards=[...w.querySelectorAll('.card')];cards.forEach((c,k)=>{const i=m.items[k];if(!i||c.querySelector('.m2'))return;c.classList.add('m2c');const x=c.querySelector('.x');if(!x)return;
  const st=el('button',{className:'m2',title:i.fav?'Favoriden çıkar':'Favori yap',textContent:i.fav?'★':'☆',onclick:()=>{i.fav=!i.fav;m.items.sort((p,q)=>(q.fav?1:0)-(p.fav?1:0));save();const o=document.getElementById('mkw');window.marketScreen&&0;redrawFav()}});
  const dt=el('button',{className:'m2',title:'Grafik (7g / 30g / 1y)',textContent:'📊',onclick:()=>detail(i)});x.prepend(dt);x.prepend(st);
  c.querySelector('h5')&&i.fav&&(c.style.outline='2px solid #E8A100')})}
function redrawFav(){document.getElementById('mkw')?.remove();marketScreen()}
// kartı tıklayınca da detay
new MutationObserver(()=>{if(document.getElementById('mkw'))decorate2()}).observe(document.body,{childList:true,subtree:true});
})();
