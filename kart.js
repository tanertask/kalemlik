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
.kmsg{position:absolute;left:12px;right:12px;bottom:46px;background:#232B52;color:#fff;border-radius:10px;padding:8px 12px;font-size:13px;text-align:center;z-index:6}
`;document.head.append(s)})();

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
   t.oninput=()=>{r.text=t.textContent.replace(/\n/g,' ');changed()};
   t.onkeydown=e=>{const s=getSelection(),range=s.rangeCount?s.getRangeAt(0):null;
    if(e.key==='Enter'){e.preventDefault();const before=document.createRange();before.selectNodeContents(t);if(range)before.setEnd(range.startContainer,range.startOffset);const at=before.toString().length;
     if(r.todo&&!r.text){r.todo=false;changed();draw();focus(i);return}
     rows.splice(i+1,0,{todo:r.todo,on:false,text:r.text.slice(at)});r.text=r.text.slice(0,at);changed();draw();focus(i+1,false)}
    else if(e.key==='Backspace'&&!r.text){e.preventDefault();if(r.todo){r.todo=false;changed();draw();focus(i)}else if(rows.length>1){rows.splice(i,1);changed();draw();focus(Math.max(0,i-1))}}
    else if(e.key==='ArrowUp'&&i){e.preventDefault();focus(i-1)}else if(e.key==='ArrowDown'&&i<rows.length-1){e.preventDefault();focus(i+1)}};
   line.append(t);body.append(line)});
  const add=B('plus','Yapılacak ekle',addItem,'Madde ekle');add.className='kadd';body.append(add);
  stick.textContent=note.sticker||'';status()}
 function addItem(){const last=rows[rows.length-1];if(last&&!last.text){last.todo=true;last.on=false}else rows.push({todo:true,on:false,text:''});changed();draw();focus(rows.length-1)}
 function toList(){const r=rows[focusAt];if(body.contains(document.activeElement)&&r&&!(focusAt===0&&!r.todo&&r.text)){r.todo=!r.todo;r.on=false;changed();draw();focus(focusAt)}else addItem()}
 function close(){pop?.remove();pop=null}
 function open(kind,build){const same=pop&&pop.dataset.kind===kind;close();root.querySelector('.kmsg')?.remove();if(same)return;pop=h('div','kpop');pop.dataset.kind=kind;pop.onmousedown=e=>e.preventDefault();build(pop);root.append(pop)}
 const paint=()=>{const c=kartRenk(note.color);root.style.background=`linear-gradient(155deg,${c[0]},${c[1]})`};
 function colors(){open('color',p=>{p.append(h('h5','','RENK'),h('div','dots',...Object.keys(KART_RENK).map(c=>{const b=h('button','');b.title='Renk';b.style.background=kartRenk(c)[1];b.onclick=()=>{note.color=c;paint();close();api.change(note)};return b})));
   const ci=h('input','');ci.type='color';ci.value=/^#[0-9a-f]{6}$/i.test(note.color)?note.color:'#FFE680';ci.title='Özel renk seç';ci.style.cssText='width:100%;height:32px;border:0;margin-top:6px;cursor:pointer;background:none';ci.oninput=()=>{note.color=ci.value;paint();api.change(note)};p.append(h('h5','','ÖZEL RENK'),ci)})}
 function emojis(sticker){open(sticker?'sticker':'emoji',p=>{p.append(h('h5','',sticker?'ÇIKARTMA':'EMOJİ'));const g=h('div','grid');
   KART_EMOJI.forEach(x=>{const b=h('button','',x);b.onclick=()=>{close();if(sticker){note.sticker=x;stick.textContent=x;api.change(note)}else{if(!rows[focusAt])focusAt=rows.length-1;rows[focusAt].text+=x;changed();draw();focus(focusAt)}};g.append(b)});p.append(g);
   if(sticker&&note.sticker){const b=B('x','Çıkartmayı kaldır',()=>{note.sticker='';stick.textContent='';close();api.change(note)},'Çıkartmayı kaldır');p.append(b)}})}
 function menu(){open('menu',p=>{const item=(i,n,fn)=>p.append(B(i,n,fn,n));
   item('sticker','Büyük çıkartma ekle',()=>{close();emojis(true)});
   if(note.img)item('x','Resmi kaldır',()=>{note.img=null;close();draw();api.change(note)});
   item('trash-2','Notu sil',()=>{close();open('del',q=>{q.append(h('h5','','NOT SİLİNSİN Mİ?'),B('trash-2','Evet, sil',()=>api.remove(note),'Evet, sil'),B('x','Vazgeç',close,'Vazgeç'))})})})}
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
   FONTS.forEach(f=>{const b=h('button','',f);b.style.fontFamily=`"${f}"`;b.onclick=()=>{note.font=f;applyFont();close();api.change(note)};p.append(b)})})}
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
 const foot=h('div','kfoot',B('list-checks','Liste',toList,'Liste'),B('image','Resim ekle',()=>file.click(),'Resim'),B('type','Yazı tipi ve harf',fontMenu,'Yazı'),B('smile','Emoji',()=>emojis(false),'Emoji'),B('send','Gönder',send,'Gönder'));
 root.append(h('div','rib','✓'),head,body,stick,meta,foot,file);
 root.addEventListener('focusin',()=>close());
 body.addEventListener('mousedown',e=>{if(e.target===body){close()}});
 if(!KI.type)KI.type='<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>';rows=parse(note.text);paint();applyFont();draw();
 return{el:root,say(text){root.querySelector('.kmsg')?.remove();const m=h('div','kmsg',text);root.append(m);setTimeout(()=>m.remove(),2600)},
  focusFirst(){focus(rows.length-1)},
  update(next){if(['text','img','sticker','color','font'].every(k=>(next[k]||'')===(note[k]||'')))return;const typing=body.contains(document.activeElement);const same=next.text===note.text&&next.img===note.img&&next.sticker===note.sticker;const colorOnly=note.color!==next.color;note=Object.assign(note,next,typing?{text:note.text}:{});paint();applyFont();if(!same&&!typing){rows=parse(note.text);draw()}}};
}
