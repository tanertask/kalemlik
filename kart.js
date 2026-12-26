'use strict';
// Yapışkan not kartı: masaüstü penceresi, mantar pano ve yüzen notlar aynı kartı kullanır
const KART_RENK={'#FFE680':['#FFF6B8','#FFE270'],'#B8E6C1':['#DFF7E3','#B3E5BF'],'#FFC9D6':['#FFE3EC','#FFC2D4'],'#C9DBFF':['#E4EDFF','#C2D6FF']};
['#FFD0A6','#FFB3A7','#E3C8FF','#BFEFF2','#D8F0A0','#F5E1B8','#E6E6E6','#FFF0C9','#A9D8FF','#F7B7E1','#CFE8D5','#F2C6A0','#C2B8F5','#9ED8C4','#FFE0F0','#D9D2C5'].forEach(c=>{KART_RENK[c]=null});
function kartRenk(c){c=/^#[0-9a-f]{6}$/i.test(c)?c:'#FFE680';if(KART_RENK[c])return KART_RENK[c];const n=parseInt(c.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,mix=(k)=>'#'+[r,g,b].map(v=>Math.round(v+(255-v)*k).toString(16).padStart(2,'0')).join('');return KART_RENK[c]=[mix(.55),mix(.12)]}
const KART_EMOJI='😀 😂 😊 😍 🤔 😎 🥳 👍 👏 🙏 💪 👀 ❤️ 🔥 ⭐ ✨ ✅ ❌ ⚠️ ❓ ❗ 💡 📌 📎 📅 ⏰ 📞 📧 📝 📚 🎓 💼 🏠 🚗 ✈️ 🛒 💰 🎂 🎁 🎯 🚀 🔧 📐 💊 ☕ 🍎 🌟 🎉'.split(' ');
(()=>{const s=document.createElement('style');s.textContent=`
.kart{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;border-radius:14px;color:#2A2F45;font:14.5px "Segoe UI Variable Text","Segoe UI",system-ui,sans-serif;overflow:hidden}
.kart *{box-sizing:border-box}
.kart button{all:unset;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:8px}
.kart button:hover{background:#00000012}
.kart button:focus-visible{outline:2px solid #5468E7}
.kart svg{width:17px;height:17px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.kart .khead{display:flex;align-items:center;gap:2px;padding:6px 8px;cursor:move;user-select:none}
.kart .khead button{width:30px;height:30px}
.kart .khead .sp{flex:1;align-self:stretch}
.kart .rib{position:absolute;left:14px;top:0;width:20px;height:30px;background:#2FA866;clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%);display:none;color:#fff;font-size:12px;text-align:center;line-height:20px;pointer-events:none}
.kart.done .rib{display:block}.kart.done .khead{padding-left:40px}
.kart .kbody{flex:1;min-height:0;overflow:auto;padding:0 14px 8px;position:relative;z-index:1}
.kart .kimg{width:100%;max-height:150px;object-fit:cover;border-radius:10px;cursor:pointer;margin-bottom:8px;display:block}
.kart .kline{display:flex;gap:9px;align-items:flex-start;padding:3px 0}
.kart .kbox{width:19px;height:19px;flex:none;margin-top:1px;border:2px solid #2a2f4588;border-radius:6px;cursor:pointer;display:grid;place-items:center;background:#ffffff70}
.kart .kbox svg{width:13px;height:13px;stroke-width:3.5;opacity:0}
.kart .kline.on .kbox{background:#2A2F45;border-color:#2A2F45;color:#fff}.kart .kline.on .kbox svg{opacity:1}
.kart .ktext{flex:1;min-width:0;outline:none;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45}
.kart .ktext:empty::before{content:attr(data-ph);opacity:.45}
.kart .kline.doing .kbox{background:linear-gradient(90deg,#2A2F45 50%,#ffffff70 50%);border-color:#2A2F45}.kart .kline.doing .ktext{font-weight:600}
.kart .kline.on .ktext{text-decoration:line-through;opacity:.5}
.kart .kline.title .ktext{font-size:23px;font-weight:800;line-height:1.25;letter-spacing:-.2px}.kart .kline.title{padding-bottom:5px;margin-bottom:3px;border-bottom:2px solid #00000026}.kart .kline.sub .ktext{font-size:14px;font-weight:600;font-style:italic;opacity:.68;line-height:1.35;padding-bottom:3px}.kart .kline.sub{margin-bottom:6px}
.kart .kadd{margin:4px 0;padding:3px 8px 3px 2px;font-size:13px;opacity:.65}
.kpop.fontp{max-height:300px;overflow:auto;min-width:210px}.kpop.fontp button{font-size:15px}.kpop .caserow{display:flex;gap:4px;padding:2px 6px}.kpop .caserow button{justify-content:center;padding:5px 4px;font-size:12.5px;flex:1;width:auto}
.kart .kmeta{display:flex;align-items:center;gap:6px;padding:0 14px 4px;font-size:11.5px;opacity:.6}
.kart .kmeta svg{width:13px;height:13px}
.kart .kfoot{display:flex;gap:4px;padding:6px 8px;border-top:1px solid #0000001a;position:relative;z-index:1}
.kart .kfoot button{flex:1;height:30px;font-size:12.5px;white-space:nowrap;overflow:hidden}
.kart .stick{position:absolute;right:8px;bottom:48px;font-size:74px;opacity:.55;transform:rotate(-12deg);pointer-events:none;line-height:1}
.kpop{position:absolute;left:8px;right:8px;bottom:44px;max-height:calc(100% - 56px);overflow:auto;background:#fff;color:#1C2440;border-radius:14px;box-shadow:0 10px 34px #0004;padding:6px;z-index:5}
.kpop button{width:100%;justify-content:flex-start;padding:7px 10px;font-size:13.5px}
.kpop h5{margin:4px 10px;font-size:11px;letter-spacing:.6px;color:#6B7391}
.kpop .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(32px,1fr))}
.kpop .grid button{padding:4px 0;justify-content:center;font-size:19px}
.kpop .dots{display:flex;gap:12px;justify-content:center;padding:6px}
.kpop .dots button{width:30px;height:30px;border-radius:50%;border:2px solid #0002;padding:0}
.kart.shaped{border-radius:0;overflow:visible;background-repeat:no-repeat!important;background-size:100% 100%!important}
.kart.shaped .khead,.kart.shaped .kfoot{position:relative;z-index:2;background:rgba(255,255,255,.9);color:#1c2440;border-radius:10px;margin:2px 6px;border-top:0}.pin:has(.kart.shaped),.pin:has(.kart.kimgshape),.sticky:has(.kart.shaped){background:none!important;box-shadow:none!important}.kart.shaped .kbody{min-height:0;flex:1;box-sizing:border-box;overflow:auto}
.kart.kimgshape{background-size:cover!important;background-position:center!important}
.kart.kimgshape .kbody{background:rgba(255,255,255,.8);margin:4px 10px;border-radius:10px;padding-top:6px}
.kpop .shg{display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:4px;padding:4px}
.kpop .shg button{height:54px;padding:0;border:1px solid #0002;background-size:100% 100%;background-repeat:no-repeat;background-position:center;border-radius:8px}
.kpop .rbrow{display:flex;gap:4px;flex-wrap:wrap;padding:2px 6px}.kpop .rbrow button{width:auto;padding:5px 8px;font-size:12.5px;border:1px solid #0002}
.kpop .rbrow button.on{background:#5468E7;color:#fff}
.kpop select{width:calc(100% - 12px);margin:2px 6px;padding:4px;border-radius:8px}
.kpop .cols{display:flex;gap:4px;align-items:center;flex-wrap:wrap;padding:4px 6px}.kpop .cols input{width:30px;height:26px;padding:0;border:0;background:none}
.kmsg{position:absolute;left:12px;right:12px;bottom:46px;background:#232B52;color:#fff;border-radius:10px;padding:8px 12px;font-size:13px;text-align:center;z-index:6}
`;document.head.append(s)})();


const KART_STAR=(n,r1,r2)=>{let p=[];for(let i=0;i<n*2;i++){const a=Math.PI*i/n-Math.PI/2,r=i%2?r2:r1;p.push((50+Math.cos(a)*r).toFixed(1)+','+(50+Math.sin(a)*r).toFixed(1))}return p.join(' ')};
const KART_SHAPES={
 ucuk:['Köşesi kıvrık','<path d="M2 2H98V72L72 98H2Z" fill="%F%" stroke="#0003" stroke-width="1"/><path d="M72 98V72H98Z" fill="rgba(0,0,0,.15)"/>','2% 2% 4% 2%','0 0 100 100'],
 balon1:['Konuşma balonu','<path d="M50 4C77 4 97 20 97 42C97 64 77 80 50 80C44 80 38 79 33 78L16 97L21 74C9 67 3 55 3 42C3 20 23 4 50 4Z" fill="%F%" stroke="#0003"/>','7% 9% 22% 9%','0 0 100 100'],
 balon2:['Dikdörtgen balon','<path d="M8 3H92Q97 3 97 8V72Q97 77 92 77H38L18 97L24 77H8Q3 77 3 72V8Q3 3 8 3Z" fill="%F%" stroke="#0003"/>','3% 4% 22% 4%','0 0 100 100'],
 bulut:['Düşünce bulutu','<path d="M24 62C6 62 3 40 20 36C18 20 38 10 52 21C60 4 88 11 85 33C102 36 100 62 82 62Z" fill="%F%" stroke="#0003"/><circle cx="28" cy="74" r="5" fill="%F%" stroke="#0003"/><circle cx="16" cy="86" r="3" fill="%F%" stroke="#0003"/>','10% 10% 26% 10%','0 0 100 100'],
 patlama:['Patlama',`<polygon points="${KART_STAR(14,49,36)}" fill="%F%" stroke="#0003"/>`,'16% 16% 16% 16%','0 0 100 100'],
 kalp:['Kalp','<path d="M50 94C8 62 2 36 21 20C34 9 46 16 50 27C54 16 66 9 79 20C98 36 92 62 50 94Z" fill="%F%" stroke="#0003"/>','20% 14% 24% 14%','0 0 100 100'],
 etiket:['Etiket','<path d="M6 20Q6 6 20 6H80Q94 6 94 20V80Q94 94 80 94H20Q6 94 6 80Z" fill="%F%" stroke="#0003"/><circle cx="50" cy="13" r="3.6" fill="#fff" stroke="#0004"/>','11% 7% 6% 7%','0 0 100 100'],
 kartpostal:['Kartpostal','<rect x="2" y="2" width="96" height="96" rx="4" fill="%F%" stroke="#0003"/><rect x="76" y="7" width="16" height="19" fill="#fff" stroke="#e46a5a" stroke-dasharray="2 1.5"/><path d="M60 88H92M60 93H84" stroke="#0004" stroke-width="1.2"/>','14% 5% 9% 5%','0 0 100 100'],
 cerceve:['Kesik çizgili','<rect x="2" y="2" width="96" height="96" rx="8" fill="%F%" stroke="#0003"/><rect x="6" y="6" width="88" height="88" rx="5" fill="none" stroke="#0005" stroke-dasharray="4 3"/>','5% 5% 4% 5%','0 0 100 100']};
const kShapeUri=(k,fill)=>{const d=KART_SHAPES[k];if(!d)return'';return 'url("data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${d[3]}" preserveAspectRatio="none">${d[1].replace(/%F%/g,fill)}</svg>`).replace(/"/g,'%22')+'")'};
const kLerp=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};

function kartOlustur(note,api){
 const h=(tag,cls,...kids)=>{const e=document.createElement(tag);if(cls)e.className=cls;e.append(...kids);return e};
 const ic=n=>{const t=document.createElement('template');t.innerHTML=`<svg viewBox="0 0 24 24">${KI[n]||''}</svg>`;return t.content.firstChild};
 const B=(icon,title,fn,label)=>{const b=h('button','');b.type='button';b.title=title;b.setAttribute('aria-label',title);b.append(ic(icon));if(label)b.append(label);b.onmousedown=e=>e.preventDefault();b.onclick=e=>{e.stopPropagation();fn(b)};return b};
 const root=h('div','kart'),body=h('div','kbody'),stick=h('div','stick'),meta=h('div','kmeta');
 let rows=[],focusAt=0,pop=null;
 const parse=t=>String(t||'').replace(/\r/g,'').split('\n').map(l=>/^[☐☑◐]/.test(l)?{todo:true,on:l[0]==='☑',doing:l[0]==='◐',text:l.slice(1).replace(/^ /,'')}:{todo:false,on:false,text:l});
 const write=()=>rows.map(r=>r.todo?(r.on?'☑ ':r.doing?'◐ ':'☐ ')+r.text:r.text).join('\n');
 const changed=()=>{note.text=write();status();api.change(note)};
 const texts=()=>[...body.querySelectorAll('.ktext')];
 function focus(i,end=true){const t=texts()[i];if(!t)return;focusAt=i;t.focus();const r=document.createRange();r.selectNodeContents(t);r.collapse(!end);const s=getSelection();s.removeAllRanges();s.addRange(r);t.scrollIntoView({block:'nearest'})}
 function status(){const todos=rows.filter(r=>r.todo);root.classList.toggle('done',todos.length>0&&todos.every(r=>r.on));
  meta.textContent='';meta.append(ic('calendar-days'),note.date||'');if(todos.length)meta.append(` · ${todos.filter(r=>r.on).length}/${todos.length} tamam`+(todos.some(r=>r.doing)?` · ${todos.filter(r=>r.doing).length} sürüyor`:''))}
 const hid='k'+Math.random().toString(36).slice(2,7);let hlNames=[];
 function rbPaint(){try{if(!window.CSS||!CSS.highlights)return;hlNames.forEach(n=>CSS.highlights.delete(n));hlNames=[];root.querySelectorAll('style.rbs').forEach(x=>x.remove());const rb=note.rb;if(!rb||!rb.m||rb.m==='yok')return;
  let cols=(rb.p==='ozel'&&rb.c&&rb.c.length)?rb.c:((window.__KPAL||{})[rb.p||'canli']||['#D6336C']);cols=cols.slice();if(rb.r)cols.reverse();
  if(rb.m==='degrade'){const N=16,g=[];for(let i=0;i<N;i++){const t=i/(N-1)*(cols.length-1),k=Math.min(cols.length-2,Math.floor(t));g.push(cols.length>1?kLerp(cols[k],cols[k+1],t-k):cols[0])}cols=g}
  const groups=cols.map(()=>new Highlight());let cnt=0;const rg=(tn,a,b)=>{const r=new Range();r.setStart(tn,a);r.setEnd(tn,b);return r};
  texts().forEach((t,i)=>{const tn=t.firstChild;if(!tn||tn.nodeType!==3||!tn.data)return;const d=tn.data;
   if(rb.m==='satir'){groups[i%cols.length].add(rg(tn,0,d.length))}
   else if(rb.m==='kelime'){for(const m of d.matchAll(/\S+/g)){groups[cnt++%cols.length].add(rg(tn,m.index,m.index+m[0].length))}}
   else if(rb.m==='harf'){for(let k=0;k<d.length;k++){if(/\s/.test(d[k]))continue;groups[cnt++%cols.length].add(rg(tn,k,k+1))}}
   else if(rb.m==='degrade'){const n=d.length;for(let k=0;k<n;k++){if(/\s/.test(d[k]))continue;groups[Math.min(cols.length-1,Math.floor(k/Math.max(1,n-1)*(cols.length-1)+.5))].add(rg(tn,k,k+1))}}});
  const st=document.createElement('style');st.className='rbs';st.textContent=cols.map((c,i)=>`::highlight(${hid}${i}){color:${c}}`).join('');root.append(st);
  groups.forEach((g,i)=>{const n=hid+i;CSS.highlights.set(n,g);hlNames.push(n)})}catch(e){}}
 function draw(){
  body.textContent='';
  if(note.img){const i=h('img','kimg');i.src=note.img;i.alt='';i.title='Üzerine çizmek için tıklayın';i.onclick=()=>api.editImage(note);body.append(i)}
  rows.forEach((r,i)=>{const line=h('div','kline'+(r.on?' on':r.doing?' doing':'')+(i===0&&!r.todo?' title':i===1&&!r.todo&&!rows[0].todo?' sub':''));
   if(r.todo){const box=h('span','kbox',ic('check'));box.setAttribute('role','checkbox');box.setAttribute('aria-checked',r.on?'true':r.doing?'mixed':'false');box.tabIndex=0;
    box.title='Yapılacak → Yapılıyor → Yapıldı (Shift: geri)';
    box.onclick=e=>{const st=r.on?2:r.doing?1:0,nx=(st+(e&&e.shiftKey?2:1))%3;r.on=nx===2;r.doing=nx===1;line.classList.toggle('on',r.on);line.classList.toggle('doing',r.doing);box.setAttribute('aria-checked',r.on?'true':r.doing?'mixed':'false');changed()};
    box.onkeydown=e=>{if(e.key===' '){e.preventDefault();box.onclick(e)}};line.append(box)}
   const t=h('div','ktext',r.text);t.contentEditable='plaintext-only';t.dataset.ph=r.todo?'Yapılacak…':i===1?'Alt başlık…':i?'':'Başlık…';
   t.onfocus=()=>focusAt=i;
   t.oninput=()=>{r.text=t.textContent.replace(/\n/g,' ');changed();rbPaint()};
   t.onkeydown=e=>{const s=getSelection(),range=s.rangeCount?s.getRangeAt(0):null;
    if(e.key==='Enter'){e.preventDefault();const before=document.createRange();before.selectNodeContents(t);if(range)before.setEnd(range.startContainer,range.startOffset);const at=before.toString().length;
     if(r.todo&&!r.text){r.todo=false;changed();draw();focus(i);return}
     rows.splice(i+1,0,{todo:r.todo,on:false,text:r.text.slice(at)});r.text=r.text.slice(0,at);changed();draw();focus(i+1,false)}
    else if(e.key==='Backspace'&&!r.text){e.preventDefault();if(r.todo){r.todo=false;changed();draw();focus(i)}else if(rows.length>1){rows.splice(i,1);changed();draw();focus(Math.max(0,i-1))}}
    else if(e.key==='ArrowUp'&&i){e.preventDefault();focus(i-1)}else if(e.key==='ArrowDown'&&i<rows.length-1){e.preventDefault();focus(i+1)}};
   line.append(t);body.append(line)});
  const add=B('plus','Yapılacak ekle',addItem,'Madde ekle');add.className='kadd';body.append(add);
  stick.textContent=note.sticker||'';status();rbPaint()}
 function addItem(){const last=rows[rows.length-1];if(last&&!last.text){last.todo=true;last.on=false}else rows.push({todo:true,on:false,text:''});changed();draw();focus(rows.length-1)}
 function toList(){const r=rows[focusAt];if(body.contains(document.activeElement)&&r&&!(focusAt===0&&!r.todo&&r.text)){r.todo=!r.todo;r.on=false;changed();draw();focus(focusAt)}else addItem()}
 function close(){pop?.remove();pop=null}
 function open(kind,build){const same=pop&&pop.dataset.kind===kind;close();root.querySelector('.kmsg')?.remove();if(same)return;pop=h('div','kpop');pop.dataset.kind=kind;pop.onmousedown=e=>e.preventDefault();build(pop);root.append(pop)}
 const paint=()=>{const c=kartRenk(note.color);const sh=note.shape&&KART_SHAPES[note.shape];root.classList.toggle('shaped',!!sh);root.classList.toggle('kimgshape',!sh&&!!note.shapeImg);
  const bs=body.style;bs.background='';bs.padding='';bs.filter='';bs.margin='';bs.backgroundSize='';
  if(sh){root.style.background='none';root.style.padding='';root.style.filter='';root.style.boxShadow='none';bs.background=kShapeUri(note.shape,c[0]);bs.backgroundSize='100% 100%';bs.backgroundRepeat='no-repeat';bs.padding=sh[2];bs.margin='2px 4px';bs.filter='drop-shadow(0 3px 5px #0004)'}
  else if(note.shapeImg){root.style.boxShadow='none';root.style.background='url("'+note.shapeImg+'")';root.style.padding='';root.style.filter=''}
  else{root.style.boxShadow='';root.style.background=`linear-gradient(155deg,${c[0]},${c[1]})`;root.style.padding='';root.style.filter=''}
  body.style.color=note.tc||''};
 function colors(){open('color',p=>{p.append(h('h5','','RENK'),h('div','dots',...Object.keys(KART_RENK).map(c=>{const b=h('button','');b.title='Renk';b.style.background=kartRenk(c)[1];b.onclick=()=>{note.color=c;paint();close();api.change(note)};return b})));
   const ci=h('input','');ci.type='color';ci.value=/^#[0-9a-f]{6}$/i.test(note.color)?note.color:'#FFE680';ci.title='Özel renk seç';ci.style.cssText='width:100%;height:32px;border:0;margin-top:6px;cursor:pointer;background:none';ci.oninput=()=>{note.color=ci.value;paint();api.change(note)};p.append(h('h5','','ÖZEL RENK'),ci)})}
 function emojis(sticker){open(sticker?'sticker':'emoji',p=>{p.append(h('h5','',sticker?'ÇIKARTMA':'EMOJİ'));const g=h('div','grid');
   KART_EMOJI.forEach(x=>{const b=h('button','',x);b.onclick=()=>{close();if(sticker){note.sticker=x;stick.textContent=x;api.change(note)}else{if(!rows[focusAt])focusAt=rows.length-1;rows[focusAt].text+=x;changed();draw();focus(focusAt)}};g.append(b)});p.append(g);
   if(sticker&&note.sticker){const b=B('x','Çıkartmayı kaldır',()=>{note.sticker='';stick.textContent='';close();api.change(note)},'Çıkartmayı kaldır');p.append(b)}})}
 function menu(){open('menu',p=>{const item=(i,n,fn)=>p.append(B(i,n,fn,n));
   item('sticker','Büyük çıkartma ekle',()=>{close();emojis(true)});
   item('shapes','Not şeklini değiştir…',()=>{close();shapeMenu()});
   if(note.img)item('x','Resmi kaldır',()=>{note.img=null;close();draw();api.change(note)});
   item('trash-2','Notu sil',()=>{close();open('del',q=>{q.append(h('h5','','NOT SİLİNSİN Mİ?'),B('trash-2','Evet, sil',()=>api.remove(note),'Evet, sil'),B('x','Vazgeç',close,'Vazgeç'))})})})}
 function shapeMenu(){open('shape',p=>{const c=kartRenk(note.color)[0];p.append(h('h5','','NOT ŞEKLİ'));const g=h('div','shg');
   const mk=(bg,title,fn)=>{const b=h('button','');b.title=title;b.style.backgroundImage=bg;if(!/^url\(/.test(bg))b.textContent=title;b.onclick=()=>{fn();close();paint();rbPaint();api.change(note)};g.append(b)};
   mk('none','Düz',()=>{note.shape='';note.shapeImg=''});
   Object.keys(KART_SHAPES).forEach(k=>mk(kShapeUri(k,c),KART_SHAPES[k][0],()=>{note.shape=k;note.shapeImg=''}));
   p.append(g,h('h5','','KARTPOSTAL STİCKERLAR (yazı üstte yarı saydam)'));const g2=h('div','shg');
   (window.__POSTCARDS||[]).forEach(x=>{const b=h('button','');b.title=x.name;b.style.backgroundImage=`url("${x.src}")`;b.onclick=()=>{note.shape='';note.shapeImg=x.src;close();paint();api.change(note)};g2.append(b)});p.append(g2);
   let us=[];try{us=(typeof S!=='undefined'&&S.stickers)||[]}catch(e){}
   if(us.length){p.append(h('h5','','STİCKERLARIM'));const g3=h('div','shg');us.forEach(x=>{const b=h('button','');b.title=x.name;b.style.backgroundImage=`url("${x.src}")`;b.style.backgroundSize='contain';b.onclick=()=>{note.shape='';note.shapeImg=x.src;close();paint();api.change(note)};g3.append(b)});p.append(g3)}})}
 function rbMenu(){open('rb',p=>{const fill=()=>{p.textContent='';const rb=note.rb||{};const set=o=>{note.rb=Object.assign({},note.rb||{},o);rbPaint();api.change(note);fill()};
    p.append(h('h5','','RENKLİ YAZI'));const r1=h('div','rbrow');[['yok','Kapalı'],['satir','Satır'],['kelime','Kelime'],['harf','Harf'],['degrade','Degrade']].forEach(([m,l])=>{const b=h('button','',l);if((rb.m||'yok')===m)b.className='on';b.onclick=()=>set({m});r1.append(b)});p.append(r1);
    p.append(h('h5','','RENK TAKIMI'));const sel=document.createElement('select');Object.entries(window.__KPALN||{canli:'Canlı'}).concat([['ozel','Özel renkler']]).forEach(([k,n])=>{const o=document.createElement('option');o.value=k;o.textContent=n;if((rb.p||'canli')===k)o.selected=true;sel.append(o)});sel.onchange=()=>set({p:sel.value});p.append(sel);
    if(rb.p==='ozel'){const cs=(rb.c&&rb.c.length?rb.c:['#D6336C','#1C7ED6','#2F9E44']).slice();const row=h('div','cols');
     cs.forEach((c,i)=>{const ci=document.createElement('input');ci.type='color';ci.value=c;ci.oninput=()=>{cs[i]=ci.value;note.rb=Object.assign({},note.rb,{c:cs.slice()});rbPaint();api.change(note)};row.append(ci)});
     const plus=h('button','','＋');plus.title='Renk ekle';plus.style.width='28px';plus.onclick=()=>{if(cs.length<10){cs.push(['#E8590C','#7048E8','#0C8599','#F2B705','#D6336C'][cs.length%5]);set({c:cs})}};
     const minus=h('button','','−');minus.title='Renk çıkar';minus.style.width='28px';minus.onclick=()=>{if(cs.length>1){cs.pop();set({c:cs})}};row.append(plus,minus);p.append(row);
     const r2=h('div','rbrow');[['İkili',2],['Üçlü',3],['Dörtlü',4]].forEach(([l,n])=>{const b=h('button','',l);b.onclick=()=>{const a=cs.slice(0,n),base=['#D6336C','#1C7ED6','#2F9E44','#E8590C'];while(a.length<n)a.push(base[a.length%4]);set({c:a})};r2.append(b)});p.append(r2)}
    p.append(h('h5','','TEK RENK (tüm not)'));const tc=document.createElement('input');tc.type='color';tc.value=note.tc||'#2A2F45';tc.style.cssText='width:calc(100% - 12px);margin:2px 6px;height:28px;border:0;background:none';tc.oninput=()=>{note.tc=tc.value;body.style.color=tc.value;api.change(note)};p.append(tc);
    const rs=h('button','','↺ Yazı rengini sıfırla');rs.onclick=()=>{note.rb=null;note.tc='';paint();rbPaint();api.change(note);fill()};p.append(rs)};fill()})}
 function send(){open('send',p=>{const item=(i,n,key)=>p.append(B(i,n,()=>{close();api.send(note,key)},n));
   const t=api.targets();p.append(h('h5','','NEREYE GÖNDERİLSİN?'));
   if(t.current)item('file-text','Açık sayfa: '+(t.current.title||'Başlıksız'),'page:'+t.current.id);
   item('file-plus','Yeni sayfa yap','newpage');
   if(t.pages.length)p.append(B('files','Sayfa seç',()=>{p.textContent='';p.append(B('arrow-left','Geri',()=>{close();send()},'Geri'));t.pages.forEach(x=>item('file-text',x.title||'Başlıksız','page:'+x.id))},'Başka sayfaya ekle…'));
   item('square-check','Görevlere ekle','task');item('calendar-days','Bugünün ajandasına','agenda');item('network','Zihin haritasına','map');item('pen-tool','Açık sayfanın tuvaline','canvas')})}

 const FONTS=['Segoe UI','Calibri','Arial','Verdana','Georgia','Times New Roman','Courier New','Trebuchet MS','Cambria','Consolas','Segoe Script','Ink Free','Comic Sans MS','Caveat','Patrick Hand','Kalam','Amatic SC','Lora','Merriweather','Playfair Display','Roboto Slab','Nunito','Poppins','Quicksand','Special Elite','JetBrains Mono'];
 const TRU=s=>s.toLocaleUpperCase('tr'),TRL=s=>s.toLocaleLowerCase('tr');
 const titleCase=s=>TRL(s).replace(/(^|[^\p{L}\p{N}'’])(\p{L})/gu,(m,a,b)=>a+TRU(b));
 const sentCase=s=>TRL(s).replace(/(^\s*|[.!?…]\s+)(\p{L})/gu,(m,a,b)=>a+TRU(b));
 const CASES=[['BÜYÜK',TRU,'BÜYÜK HARF'],['küçük',TRL,'küçük harf'],['İlk Harf',titleCase,'Her Kelimenin İlk Harfi Büyük'],['Cümle',sentCase,'Cümle düzeni']];
 function applyCase(fn){const r=rows[focusAt];if(body.contains(document.activeElement)&&r){r.text=fn(r.text);}else rows.forEach(x=>x.text=fn(x.text));changed();draw();focus(Math.min(focusAt,rows.length-1))}
 const applyFont=()=>{body.style.fontFamily=note.font?`"${note.font}",system-ui,sans-serif`:''};
 function fontMenu(){open('font',p=>{p.classList.add('fontp');p.append(h('h5','','HARF'));const cr=h('div','caserow');CASES.forEach(([l,f,t])=>{const b=h('button','',l);b.title=t;b.onclick=()=>{applyCase(f);close()};cr.append(b)});p.append(cr,h('h5','','YAZI TİPİ'));
   const d=h('button','','Varsayılan');d.onclick=()=>{note.font='';applyFont();close();api.change(note)};p.append(d);
   const more=[...(window.__userFonts||[]),...(window.__HAND2||[]),...(window.__GRAF2||[])];[...new Set([...FONTS,...more])].forEach(f=>{const b=h('button','',f);b.style.fontFamily=`"${f}"`;b.onclick=()=>{note.font=f;applyFont();close();api.change(note)};p.append(b)})})}
 const file=h('input','');file.type='file';file.accept='image/*';file.hidden=true;
 file.onchange=()=>{const f=file.files[0];file.value='';if(!f)return;const url=URL.createObjectURL(f),i=new Image();
  i.onload=()=>{const k=Math.min(1,1400/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);note.img=c.toDataURL('image/jpeg',.85);URL.revokeObjectURL(url);draw();api.change(note)};
  i.onerror=()=>api.message?.('Resim açılamadı.');i.src=url};
 const head=h('div','khead',B('plus','Yeni not',()=>api.add()));
 if(api.select)head.append(B('check','Seç',b=>{const on=api.select(note);b.style.background=on?'#5468E7':'';b.style.color=on?'#fff':''}));
 const sp=h('span','sp');head.append(sp);
 const pin=B(api.pinIcon||'pin',api.pinTitle(note),b=>{api.pin(note);pinState(b)});const pinState=b=>{const on=api.pinned(note);b.style.background=on?'#16A34A':'';b.style.color=on?'#fff':'';b.title=api.pinTitle(note)};pinState(pin);
 const flag=B('flag','Masaüstünde göster: işaretle',b=>{note.marked=!note.marked;flagState(flag);api.change(note)});const flagState=b=>{b.style.background=note.marked?'#E8590C':'';b.style.color=note.marked?'#fff':'';b.title=note.marked?'İşaretli: “İşaretli notları göster” ile masaüstüne gelir':'İşaretle: “İşaretli notları göster” ile masaüstüne gelsin'};flagState(flag);
 head.append(flag,pin,B('palette','Renk',colors),B('ellipsis','Diğer',menu));
 if(api.hide)head.append(B('x','Kapat (not silinmez)',()=>api.hide(note)));
 head.onpointerdown=e=>{if((e.target===head||e.target===sp)&&e.button===0)api.drag?.(e)};
 const foot=h('div','kfoot',B('list-checks','Liste',toList,'Liste'),B('image','Resim ekle',()=>file.click(),'Resim'),B('type','Yazı tipi ve harf',fontMenu,'Yazı'),B('palette','Renkli yazı',rbMenu,'Renkli'),B('smile','Emoji',()=>emojis(false),'Emoji'),B('send','Gönder',send,'Gönder'));
 root.append(h('div','rib','✓'),head,body,stick,meta,foot,file);
 root.addEventListener('focusin',()=>close());
 body.addEventListener('mousedown',e=>{if(e.target===body){close()}});
 if(!KI.type)KI.type='<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>';rows=parse(note.text);paint();applyFont();draw();
 return{el:root,say(text){root.querySelector('.kmsg')?.remove();const m=h('div','kmsg',text);root.append(m);setTimeout(()=>m.remove(),2600)},
  focusFirst(){focus(rows.length-1)},
  update(next){if(['text','img','sticker','color','font','shape','shapeImg','tc'].every(k=>(next[k]||'')===(note[k]||''))&&JSON.stringify(next.rb||null)===JSON.stringify(note.rb||null))return;const typing=body.contains(document.activeElement);const same=next.text===note.text&&next.img===note.img&&next.sticker===note.sticker;const colorOnly=note.color!==next.color;note=Object.assign(note,next,typing?{text:note.text}:{});paint();applyFont();rbPaint();if(!same&&!typing){rows=parse(note.text);draw()}}};
}
