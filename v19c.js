// ===== 1.9c: Paint tarzı çizim paneli, sürüklenip sabitlenen görseller =====
document.head.append(el('style',{textContent:`
#editor{position:relative}
#editor img{cursor:grab}#editor img[data-pin="1"]{cursor:default;outline:1px dashed transparent}
#editor img.abs{position:absolute;margin:0;z-index:2}
#editor img.dragging{opacity:.8;cursor:grabbing;outline:2px solid var(--blue)}
#imgbar{position:fixed;z-index:400;display:flex;gap:2px;background:var(--panel);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:4px;box-shadow:0 8px 28px #0004}
#imgbar button{border:0;background:none;color:inherit;padding:5px 8px;border-radius:8px;cursor:pointer;font-size:13px;white-space:nowrap}#imgbar button:hover{background:var(--sel)}
#imgbar i{width:1px;background:var(--line);margin:3px 2px}
dialog#paint.ptd{width:min(1200px,96vw);height:min(820px,94vh);max-width:none;padding:0;border:1px solid var(--line);border-radius:10px;background:#e9eef7;color:#1b2430;overflow:hidden}
dialog#paint.ptd[open]{display:flex;flex-direction:column}
.ptd .ttl{display:flex;align-items:center;gap:8px;background:#fff;padding:6px 10px;border-bottom:1px solid #cfd8e6;font-size:13px}
.ptd .ttl b{flex:1;text-align:center}
.ptd .rib{display:flex;flex-wrap:wrap;row-gap:6px;gap:0;background:#f7f9fc;border-bottom:1px solid #cfd8e6;padding:6px 6px;overflow-x:auto;align-items:stretch}
.ptd .grp{display:flex;flex-direction:column;border-right:1px solid #d5dce8;padding:0 8px;min-width:max-content}
.ptd .grp .row{display:flex;gap:2px;flex-wrap:wrap;align-items:center;flex:1}
.ptd .grp small{text-align:center;color:#5b6678;font-size:11px;margin-top:2px}
.ptd .tl{width:36px;height:34px;border:1px solid transparent;border-radius:4px;background:none;font-size:18px;cursor:pointer;color:#1b2430;display:grid;place-items:center}
.ptd .tl:hover{background:#dbe7fb;border-color:#b6c9ee}.ptd .tl.on{background:#c2d7fa;border-color:#6b94de}
.ptd .tx{height:26px;border:1px solid transparent;border-radius:4px;background:none;font-size:12px;cursor:pointer;color:#1b2430;padding:0 7px}.ptd .tx:hover{background:#dbe7fb;border-color:#b6c9ee}
.ptd .pal{display:grid;grid-template-columns:repeat(14,18px);gap:2px}
.ptd .pal i{width:18px;height:18px;border:1px solid #8a94a6;cursor:pointer;display:block}
.ptd .cur{position:relative;width:46px;height:40px;margin-right:6px}
.ptd .cur i{position:absolute;width:26px;height:26px;border:2px solid #fff;outline:1px solid #8a94a6}
.ptd .stage{flex:1;overflow:auto;background:#aab4c3;padding:16px;display:grid;place-items:start center}
.ptd .stage .wrap{position:relative;box-shadow:0 0 0 1px #556,0 6px 20px #0005;background:#fff;line-height:0}
.ptd canvas{display:block;touch-action:none;cursor:crosshair}
.ptd .sel{position:absolute;border:1px dashed #123;background:#3a7bff22;pointer-events:none}
.ptd .st{display:flex;gap:18px;background:#f7f9fc;border-top:1px solid #cfd8e6;padding:3px 12px;font-size:12px;color:#334}
.ptd .st .z{margin-left:auto;display:flex;gap:6px;align-items:center}
.ptd select,.ptd input[type=range]{font-size:12px}
`}));
async function annotate(src){
 const d=$('#paint'),img=await loadImg(src);d.className='ptd';d.textContent='';
 const cv=el('canvas',{width:img.width,height:img.height}),g=cv.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(img,0,0);
 const png=/^data:image\/png/.test(src);
 let tool='pencil',fg='#000000',bg='#ffffff',size=3,fillMode='outline',zoom=1,undo=[],redo=[],snap=null,start=null,pts=[],selR=null,balloon=0;
 const push=()=>{undo.push(g.getImageData(0,0,cv.width,cv.height));if(undo.length>40)undo.shift();redo=[]};
 const put=im=>{if(cv.width!==im.width||cv.height!==im.height){cv.width=im.width;cv.height=im.height}g.putImageData(im,0,0);fit()};
 const doUndo=()=>{if(!undo.length)return;redo.push(g.getImageData(0,0,cv.width,cv.height));put(undo.pop())};
 const doRedo=()=>{if(!redo.length)return;undo.push(g.getImageData(0,0,cv.width,cv.height));put(redo.pop())};
 const fit=()=>{cv.style.width=cv.width*zoom+'px';cv.style.height=cv.height*zoom+'px';stat()};
 const sb=el('span');const stat=(p)=>{sb.textContent=(p?`✛ ${p[0]}, ${p[1]} px   `:'')+`▭ ${cv.width} × ${cv.height} px`;zl.textContent=Math.round(zoom*100)+'%'};
 const zl=el('span');
 const at=e=>{const r=cv.getBoundingClientRect();return[Math.max(0,Math.min(cv.width-1,Math.round((e.clientX-r.left)*cv.width/r.width))),Math.max(0,Math.min(cv.height-1,Math.round((e.clientY-r.top)*cv.height/r.height)))]};
 const hexRGB=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
 const toHex=(r,gg,b)=>'#'+[r,gg,b].map(v=>v.toString(16).padStart(2,'0')).join('');
 function flood(x,y,col){const w=cv.width,h=cv.height,im=g.getImageData(0,0,w,h),a=im.data,i0=(y*w+x)*4,t=[a[i0],a[i0+1],a[i0+2],a[i0+3]],c=hexRGB(col);if(t[0]===c[0]&&t[1]===c[1]&&t[2]===c[2]&&t[3]===255)return;
  const eq=i=>Math.abs(a[i]-t[0])<24&&Math.abs(a[i+1]-t[1])<24&&Math.abs(a[i+2]-t[2])<24&&Math.abs(a[i+3]-t[3])<24;const st=[[x,y]];
  while(st.length){const[px,py]=st.pop();let xx=px;while(xx>=0&&eq((py*w+xx)*4))xx--;xx++;let up=false,dn=false;
   while(xx<w&&eq((py*w+xx)*4)){const i=(py*w+xx)*4;a[i]=c[0];a[i+1]=c[1];a[i+2]=c[2];a[i+3]=255;
    if(py>0){const k=eq(((py-1)*w+xx)*4);if(k&&!up){st.push([xx,py-1]);up=true}else if(!k)up=false}
    if(py<h-1){const k=eq(((py+1)*w+xx)*4);if(k&&!dn){st.push([xx,py+1]);dn=true}else if(!k)dn=false}xx++}}
  g.putImageData(im,0,0)}
 function shape(k,a,b,sh){g.save();g.lineWidth=size;g.lineCap=g.lineJoin='round';g.strokeStyle=fg;g.fillStyle=bg;
  const x=Math.min(a[0],b[0]),y=Math.min(a[1],b[1]),w=Math.abs(b[0]-a[0]),h=Math.abs(b[1]-a[1]);g.beginPath();
  if(k==='line'||k==='arrow'){g.moveTo(...a);g.lineTo(...b);g.stroke();if(k==='arrow'){const q=Math.atan2(b[1]-a[1],b[0]-a[0]),L=Math.max(10,size*4);g.beginPath();g.moveTo(...b);g.lineTo(b[0]-L*Math.cos(q-.45),b[1]-L*Math.sin(q-.45));g.moveTo(...b);g.lineTo(b[0]-L*Math.cos(q+.45),b[1]-L*Math.sin(q+.45));g.stroke()}g.restore();return}
  if(k==='rect')g.rect(x,y,w,h);else if(k==='round'){const r=Math.min(w,h)/5;g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
  else if(k==='ellipse')g.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,7);else if(k==='tri'){g.moveTo(x+w/2,y);g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.closePath()}else if(k==='diamond'){g.moveTo(x+w/2,y);g.lineTo(x+w,y+h/2);g.lineTo(x+w/2,y+h);g.lineTo(x,y+h/2);g.closePath()}
  else if(k==='star'){const cx=x+w/2,cy=y+h/2;for(let i=0;i<10;i++){const r=i%2?.45:1,q=-Math.PI/2+i*Math.PI/5;g.lineTo(cx+Math.cos(q)*w/2*r,cy+Math.sin(q)*h/2*r)}g.closePath()}
  if(fillMode!=='outline'){g.fillStyle=fillMode==='solid'?fg:bg;g.fill()}if(fillMode!=='solid')g.stroke();g.restore()}
 const SH=['line','arrow','rect','round','ellipse','tri','diamond','star'];
 async function pdown(e){if(e.button===2&&tool==='fill'){}const p=at(e);const right=e.button===2;const col=right?bg:fg;cv.setPointerCapture(e.pointerId);start=p;
  if(tool==='picker'){const v=g.getImageData(p[0],p[1],1,1).data;const h=toHex(v[0],v[1],v[2]);if(right)setBg(h);else setFg(h);start=null;return}
  if(tool==='fill'){push();flood(p[0],p[1],col);start=null;return}
  if(tool==='zoom'){zoom=e.button===2?Math.max(.25,zoom/1.5):Math.min(8,zoom*1.5);fit();start=null;return}
  if(tool==='text'){start=null;const s=await ask('Yazılacak metin');if(s){push();g.fillStyle=col;g.font=`bold ${Math.max(12,size*5)}px "Segoe UI",sans-serif`;g.textBaseline='top';s.split('\n').forEach((l,i)=>g.fillText(l,p[0],p[1]+i*size*6))}return}
  if(tool==='balloon'){start=null;push();balloon++;const r=Math.max(12,size*4);g.fillStyle='#fff';g.strokeStyle=fg;g.lineWidth=Math.max(2,size/2);g.beginPath();g.arc(p[0],p[1],r,0,7);g.fill();g.stroke();g.fillStyle=fg;g.font=`bold ${r*1.1}px "Segoe UI"`;g.textAlign='center';g.textBaseline='middle';g.fillText(balloon,p[0],p[1]+1);g.textAlign='left';return}
  push();snap=g.getImageData(0,0,cv.width,cv.height);pts=[p];
  if(tool==='pencil'||tool==='brush'||tool==='eraser'||tool==='marker'||tool==='spray'){stroke(p,p,col)}
  if(tool==='select'){selR=null;selBox.style.display='none'}
  cv._col=col}
 function stroke(a,b,col){g.save();g.lineCap=g.lineJoin='round';g.strokeStyle=g.fillStyle=col;
  if(tool==='pencil'){g.lineWidth=1}else if(tool==='brush'){g.lineWidth=size*2}else if(tool==='eraser'){g.strokeStyle=bg;g.lineWidth=size*3;g.lineCap='square'}
  else if(tool==='marker'){g.globalAlpha=.08;g.lineWidth=size*5;g.lineCap='butt'}
  if(tool==='spray'){for(let i=0;i<size*3;i++){const q=Math.random()*6.28,r=Math.random()*size*4;g.fillRect(b[0]+Math.cos(q)*r,b[1]+Math.sin(q)*r,1.4,1.4)}g.restore();return}
  g.beginPath();g.moveTo(...a);g.lineTo(b[0]+.01,b[1]+.01);g.stroke();g.restore()}
 function pmove(e){const p=at(e);stat(p);if(!start)return;const col=cv._col;
  if(['pencil','brush','eraser','marker','spray'].includes(tool)){const last=pts[pts.length-1];pts.push(p);stroke(last,p,col);return}
  g.putImageData(snap,0,0);
  if(SH.includes(tool)){shape(tool,start,p)}
  else if(tool==='select'){const x=Math.min(start[0],p[0]),y=Math.min(start[1],p[1]);selR={x,y,w:Math.abs(p[0]-start[0]),h:Math.abs(p[1]-start[1])};boxSel()}}
 function pup(){if(!start)return;if(tool==='select'){undo.pop()}start=null}
 const selBox=el('div',{className:'sel',style:'display:none'});
 const boxSel=()=>{if(!selR){selBox.style.display='none';return}Object.assign(selBox.style,{display:'block',left:selR.x*zoom+'px',top:selR.y*zoom+'px',width:selR.w*zoom+'px',height:selR.h*zoom+'px'})};
 cv.onpointerdown=pdown;cv.onpointermove=pmove;cv.onpointerup=pup;cv.oncontextmenu=e=>e.preventDefault();
 // seçim çizimleri sırasında snapshot geri yüklenir; seçim kutusu üst katmanda
 const tools=[['select','⬚','Seç (kırpmak için)'],['pencil','✏️','Kurşun kalem'],['brush','🖌','Fırça'],['marker','🖍','Fosforlu'],['spray','💨','Sprey'],['fill','🪣','Boya kovası'],['text','🅰','Metin'],['eraser','🩹','Silgi'],['picker','💧','Renk seçici'],['zoom','🔍','Yakınlaştır (sağ tık: uzaklaştır)'],['balloon','①','Numara balonu']];
 const shs=[['line','╱','Çizgi'],['arrow','➚','Ok'],['rect','▭','Dikdörtgen'],['round','▢','Yuvarlak dikdörtgen'],['ellipse','◯','Elips'],['tri','△','Üçgen'],['diamond','◇','Baklava'],['star','☆','Yıldız']];
 const tbtn={};const mk=([k,i,t])=>{const b=el('button',{className:'tl',textContent:i,title:t,onclick:()=>setTool(k)});tbtn[k]=b;return b};
 const setTool=k=>{tool=k;Object.entries(tbtn).forEach(([a,b])=>b.classList.toggle('on',a===k));cv.style.cursor=k==='picker'?'copy':k==='zoom'?'zoom-in':k==='text'?'text':'crosshair'};
 const c1=el('i',{style:'left:0;top:0;background:'+fg,title:'Renk 1 (ön plan)'}),c2=el('i',{style:'left:16px;top:12px;background:'+bg,title:'Renk 2 (arka plan)'});
 const setFg=h=>{fg=h;c1.style.background=h;cp.value=h},setBg=h=>{bg=h;c2.style.background=h};
 const cp=el('input',{type:'color',value:fg,title:'Özel renk',style:'width:34px;height:28px;padding:0;border:0;background:none',oninput:e=>setFg(e.target.value)});
 const PAL=['#000000','#7f7f7f','#880015','#ed1c24','#ff7f27','#fff200','#22b14c','#00a2e8','#3f48cc','#a349a4','#ffffff','#c3c3c3','#b97a57','#ffaec9','#ffc90e','#efe4b0','#b5e61d','#99d9ea','#7092be','#c8bfe7','#ff5c8a','#2b8a3e','#1c2440','#f2c94c','#e4527c','#5468E7','#0b7285','#495057'];
 const pal=el('div',{className:'pal'},...PAL.map(c=>el('i',{style:'background:'+c,title:c,onclick:()=>setFg(c),oncontextmenu:e=>{e.preventDefault();setBg(c)}})));
 const sz=el('select',{onchange:e=>size=+e.target.value},...[1,2,3,5,8,12,18,26,40].map(v=>el('option',{value:v,textContent:v+' px',selected:v===3})));
 const fm=el('select',{onchange:e=>fillMode=e.target.value},el('option',{value:'outline',textContent:'Yalnız kontur'}),el('option',{value:'both',textContent:'Kontur + dolgu'}),el('option',{value:'solid',textContent:'Düz dolgu'}));
 const doCrop=()=>{if(!selR||selR.w<2||selR.h<2){toast('Önce “Seç” aracıyla kırpılacak alanı sürükleyin.');return}push();const im=g.getImageData(selR.x,selR.y,selR.w,selR.h);cv.width=selR.w;cv.height=selR.h;g.putImageData(im,0,0);selR=null;boxSel();fit()};
 const xform=fn=>{push();const c=el('canvas');fn(c);cv.width=c.width;cv.height=c.height;g.drawImage(c,0,0);fit()};
 const copy=()=>{const c=el('canvas',{width:cv.width,height:cv.height});c.getContext('2d').drawImage(cv,0,0);return c};
 const rot=dir=>xform(c=>{const s=copy();c.width=s.height;c.height=s.width;const x=c.getContext('2d');x.translate(c.width/2,c.height/2);x.rotate(dir*Math.PI/2);x.drawImage(s,-s.width/2,-s.height/2);cv.width=c.width;cv.height=c.height});
 const flip=h=>xform(c=>{const s=copy();c.width=s.width;c.height=s.height;const x=c.getContext('2d');if(h){x.translate(c.width,0);x.scale(-1,1)}else{x.translate(0,c.height);x.scale(1,-1)}x.drawImage(s,0,0)});
 const resize=async()=>{const v=await ask('Yeni boyut (yüzde, örn. 50)',{value:'100'});const k=+v/100;if(!(k>0&&k<8))return;xform(c=>{const s=copy();c.width=Math.max(1,Math.round(s.width*k));c.height=Math.max(1,Math.round(s.height*k));c.getContext('2d').drawImage(s,0,0,c.width,c.height)})};
 const grp=(t,...x)=>el('div',{className:'grp'},el('div',{className:'row'},...x),el('small',{textContent:t}));
 return new Promise(ok=>{const done=v=>{window.removeEventListener('keydown',kk,true);d.close();d.textContent='';d.className='';ok(v)};
  const kk=e=>{if(!d.open)return;if(e.ctrlKey&&e.key.toLowerCase()==='z'){e.preventDefault();e.stopPropagation();doUndo()}else if(e.ctrlKey&&e.key.toLowerCase()==='y'){e.preventDefault();e.stopPropagation();doRedo()}};window.addEventListener('keydown',kk,true);
  const ttl=el('div',{className:'ttl'},el('span',{textContent:'🎨'}),el('button',{className:'tx',textContent:'↶',title:'Geri al (Ctrl+Z)',onclick:doUndo}),el('button',{className:'tx',textContent:'↷',title:'Yinele (Ctrl+Y)',onclick:doRedo}),el('b',{textContent:'Resim – Çizim'}),el('button',{className:'tx',textContent:'💾 Kaydet',style:'background:#2b6be0;color:#fff',onclick:()=>done(png?cv.toDataURL('image/png'):cv.toDataURL('image/jpeg',.92))}),el('button',{className:'tx',textContent:'✕ Vazgeç',onclick:()=>done(null)}));
  const rib=el('div',{className:'rib'},
   grp('Resim',el('button',{className:'tx',textContent:'✂ Kırp',onclick:doCrop}),el('button',{className:'tx',textContent:'⤡ Yeniden boyutla',onclick:resize}),el('button',{className:'tx',textContent:'⟳ Sağa',onclick:()=>rot(1)}),el('button',{className:'tx',textContent:'⟲ Sola',onclick:()=>rot(-1)}),el('button',{className:'tx',textContent:'⇋ Yatay çevir',onclick:()=>flip(true)}),el('button',{className:'tx',textContent:'⇵ Dikey çevir',onclick:()=>flip(false)})),
   grp('Araçlar',...tools.map(mk)),
   grp('Şekiller',...shs.map(mk),fm),
   grp('Boyut',sz),
   grp('Renkler',el('div',{className:'cur'},c2,c1),pal,cp));
  const wrap=el('div',{className:'wrap'},cv,selBox),stage=el('div',{className:'stage'},wrap);
  const zs=el('input',{type:'range',min:25,max:400,value:100,oninput:e=>{zoom=e.target.value/100;fit();boxSel()}});
  const st=el('div',{className:'st'},sb,el('span',{className:'z'},'−',zs,'+',zl));
  stage.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();zoom=Math.max(.25,Math.min(8,zoom*(e.deltaY<0?1.1:.9)));zs.value=zoom*100;fit();boxSel()}},{passive:false});
  d.append(ttl,rib,stage,st);d.oncancel=e=>{e.preventDefault();done(null)};d.showModal();
  // büyük resimleri ekrana sığdır
  setTimeout(()=>{const k=Math.min(1,(stage.clientWidth-40)/img.width,(stage.clientHeight-40)/img.height);zoom=Math.max(.25,k);zs.value=zoom*100;fit();setTool('pencil')},30)})
}
window.annotate=annotate;
// ---- görseller: sürükle, sabitle ----
let ibar=null;const closeBar=()=>{ibar&&ibar.remove();ibar=null};
const edCh=()=>{const e=$('#editor');e.dispatchEvent(new Event('input',{bubbles:true}));if(typeof syncEditor==='function')syncEditor()};
function placeAbs(img,x,y){const ed=$('#editor');img.classList.add('abs');img.style.position='absolute';img.style.float='none';img.style.left=Math.round(x)+'px';img.style.top=Math.round(y)+'px'}
function edPos(clientX,clientY,offX,offY){const ed=$('#editor'),r=ed.getBoundingClientRect();return[clientX-r.left-ed.clientLeft+ed.scrollLeft-offX,clientY-r.top-ed.clientTop+ed.scrollTop-offY]}
function imgBar(img){closeBar();const r=img.getBoundingClientRect();const pinned=img.dataset.pin==='1',ed=$('#editor');
 const B=(t,f,ti)=>el('button',{textContent:t,title:ti||t,onclick:e=>{e.stopPropagation();f();edCh();if(ibar)imgBar(img)}});
 const abs=img.classList.contains('abs');
 const items=[B(pinned?'📌 Sabit (çöz)':'📍 Sabitle',()=>{if(pinned){delete img.dataset.pin;img.draggable=true}else{img.dataset.pin='1';img.draggable=false}},'Bulunduğu yerde kilitle / kilidi aç'),
  el('i'),B('⇤',()=>{pinned||0;if(abs){img.style.left='0px'}else{img.style.float='left';img.style.marginRight='14px'}},'Sola yasla'),
  B('⇔',()=>{if(abs){img.style.left=Math.max(0,(ed.clientWidth-img.clientWidth)/2)+'px'}else{img.style.float='';img.style.display='block';img.style.margin='8px auto'}},'Ortala'),
  B('⇥',()=>{if(abs){img.style.left=Math.max(0,ed.clientWidth-img.clientWidth-10)+'px'}else{img.style.float='right';img.style.marginLeft='14px'}},'Sağa yasla'),
  B('↧ Satırda',()=>{img.classList.remove('abs');['position','left','top','float','display','margin','marginLeft','marginRight'].forEach(k=>img.style[k]='')},'Metin akışına geri al'),
  el('i'),B('−',()=>{img.style.width=Math.max(40,img.clientWidth*.8)+'px';img.style.height='auto'},'Küçült'),B('+',()=>{img.style.width=Math.min(ed.clientWidth,img.clientWidth*1.25)+'px';img.style.height='auto'},'Büyüt'),
  el('i'),B('🎨 Çiz',async()=>{const x=await annotate(img.src);if(x){img.src=x;edCh()}}),B('🗑',()=>{img.remove();closeBar()},'Resmi sil')];
 ibar=el('div',{id:'imgbar'},...items);document.body.append(ibar);const w=ibar.offsetWidth;ibar.style.left=Math.max(6,Math.min(innerWidth-w-6,r.left))+'px';ibar.style.top=Math.max(6,r.top-44<6?r.bottom+6:r.top-44)+'px'}
imageMenu=function(img){imgBar(img)};
{const ed=$('#editor');
 ed.addEventListener('dragstart',e=>{if(e.target.tagName==='IMG')e.preventDefault()},true);
 ed.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.tagName!=='IMG'){closeBar();return}const pg=page();if(pg?.enc||pg?.deleted)return;
  const img=e.target;e.stopImmediatePropagation();
  const sx=e.clientX,sy=e.clientY,r=img.getBoundingClientRect(),offX=sx-r.left,offY=sy-r.top;let moved=false;
  const mv=ev=>{if(img.dataset.pin==='1')return;if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)<5)return;moved=true;closeBar();img.classList.add('dragging');
   const[x,y]=edPos(ev.clientX,ev.clientY,offX,offY);placeAbs(img,Math.max(0,x),Math.max(0,y))};
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);img.classList.remove('dragging');if(moved){edCh();toast('Görsel taşındı. Tıklayıp 📍 Sabitle ile kilitleyebilirsiniz.')}else imgBar(img)};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);e.preventDefault()},true);
 // eski click işleyicisi iletişim kutusu açmasın
 ed.addEventListener('click',e=>{if(e.target.tagName==='IMG')e.stopImmediatePropagation()},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeBar()});
 document.addEventListener('scroll',closeBar,true)}
// ===== Kitap listesi: ekle / çıkar / düzenle =====
function bookTbl(){const e=$('#editor');return e&&e.querySelector('table[data-kl]')}
function bookRows(){const t=bookTbl();return t?[...t.querySelectorAll('tbody tr')]:[]}
function bookManager(){const t=bookTbl();if(!t||!['yazi','belge'].includes(view.mode)){choose('Kitap listesi bulunamadı',[['Yeni kitap okuma listesi oluştur',newBookList]]);return}
 kd(d=>{const draw=()=>{d.textContent='';d.append(el('h3',{textContent:'📚 Kitapları yönet'}));
   const rows=bookRows();if(!rows.length)d.append(el('p',{style:'color:var(--muted)',textContent:'Listede kitap yok.'}));
   const box=el('div',{style:'max-height:46vh;overflow:auto;display:grid;gap:4px;margin:6px 0'});
   rows.forEach(tr=>{const c=[...tr.children].map(x=>x.textContent.trim());const st=el('select',{onchange:e=>{if(tr.children[3]){tr.children[3].textContent=e.target.value;const dt=new Date().toLocaleDateString('tr-TR');if(e.target.value==='Okundu'&&tr.children[5])tr.children[5].textContent=dt;if(e.target.value==='Okunuyor'&&tr.children[4]&&!tr.children[4].textContent.trim())tr.children[4].textContent=dt;edCh()}}},...['Okunacak','Okunuyor','Okundu'].map(x=>el('option',{textContent:x,selected:x===c[3]})));
    box.append(el('div',{style:'display:flex;gap:6px;align-items:center;padding:4px 6px;border:1px solid var(--line);border-radius:8px'},el('span',{style:'flex:1;min-width:0',innerHTML:''},el('b',{textContent:c[1]||'(adsız)'}),el('small',{style:'display:block;color:var(--muted)',textContent:c[2]||''})),st,btn('✕ Çıkar',()=>{tr.remove();edCh();draw();toast('Kitap listeden çıkarıldı.')})))});
   d.append(box,el('b',{textContent:'Yeni kitap'}));const tt=fld(d,'Kitap adı',el('input')),aa=fld(d,'Yazar',el('input')),ss=fld(d,'Durum',el('select',{},...['Okunacak','Okunuyor','Okundu'].map(x=>el('option',{textContent:x}))));const msg=el('p',{style:'color:var(--muted);font-size:13px'});d.append(msg);
   const go=async()=>{if(!tt.value.trim())return;msg.textContent='Kapak aranıyor…';const r=await findBook(tt.value.trim(),aa.value.trim());const b={title:r?.title||tt.value.trim(),author:r?.author||aa.value.trim(),cover:r?.cover||'',status:ss.value,start:ss.value!=='Okunacak'?new Date().toLocaleDateString('tr-TR'):'',end:ss.value==='Okundu'?new Date().toLocaleDateString('tr-TR'):''};
    t.querySelector('tbody').insertAdjacentHTML('beforeend',bookRow(b));edCh();draw()};
   tt.onkeydown=aa.onkeydown=e=>{if(e.key==='Enter')go()};
   d.append(el('div',{className:'acts'},btn('＋ Ekle',go),btn('🧹 Okunanları çıkar',()=>{bookRows().filter(r=>r.children[3]&&r.children[3].textContent.trim()==='Okundu').forEach(r=>r.remove());edCh();draw()}),btn('Kapat',closeKd)))};draw()})}
window.bookManager=bookManager;
{const m=MENUS['Düzenle'];MENUS['Düzenle']=()=>m().map(x=>x&&x[0]==='Listeye kitap ekle…'?['📚 Kitap ekle / çıkar…',bookManager]:x)}
$('#editor').addEventListener('contextmenu',e=>{const tr=e.target.closest&&e.target.closest('table[data-kl] tbody tr');if(!tr||typeof ctxMenu!=='function')return;e.preventDefault();
 const setSt=s=>{tr.children[3].textContent=s;edCh()};
 ctxMenu(e,[['📚 Kitap ekle / çıkar…',bookManager],null,['Durum: Okunacak',()=>setSt('Okunacak')],['Durum: Okunuyor',()=>setSt('Okunuyor')],['Durum: Okundu',()=>setSt('Okundu')],null,['✕ Bu kitabı listeden çıkar',()=>{tr.remove();edCh();toast('Kitap çıkarıldı.')}]])});
// ===== Gezi: defter, harcama, harita notları, raporlar, ajanda =====
document.head.append(el('style',{textContent:`
#tripd{position:absolute;right:12px;top:58px;bottom:12px;width:min(520px,92vw);z-index:1200;background:var(--panel);color:var(--ink);border:1px solid var(--line);border-radius:14px;box-shadow:0 14px 50px #0006;display:flex;flex-direction:column}
#tripd .th{display:flex;gap:4px;padding:8px;border-bottom:1px solid var(--line);flex-wrap:wrap}#tripd .th button{border:0;background:none;color:inherit;padding:6px 10px;border-radius:8px;cursor:pointer}#tripd .th button.on{background:var(--sel);font-weight:700}
#tripd .tbd{flex:1;overflow:auto;padding:12px;font-size:13px}#tripd input,#tripd select,#tripd textarea{background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:5px 7px;font:inherit}
#tripd label{display:block;margin:6px 0 2px;color:var(--muted);font-size:12px}#tripd .r2{display:grid;grid-template-columns:1fr 1fr;gap:8px}#tripd textarea{width:100%;min-height:90px}
#tripd table{width:100%;border-collapse:collapse}#tripd td,#tripd th{border-bottom:1px solid var(--line);padding:3px 4px;text-align:left}
#tripd .card{border:1px solid var(--line);border-radius:10px;padding:8px;margin:6px 0;background:var(--paper)}
`}));
const CATS={ziyaret:'📍 Ziyaret',yeme:'🍽 Yeme-içme',konak:'🛏 Barınma',yol:'🚗 Yolculuk',aktivite:'🎟 Etkinlik/bilet',alisveris:'🛍 Alışveriş',diger:'💬 Diğer'};
const tesc=s=>String(s??'').replace(/[<&>"]/g,c=>({'<':'&lt;','&':'&amp;','>':'&gt;','"':'&quot;'}[c]));
const tmoney=(v,t)=>(Math.round((+v||0)*100)/100).toLocaleString('tr-TR')+' '+(t.cur||'₺');
function tripExp(t){t.exp=t.exp||[];return t.exp}
function tripTotals(t){const by={};let tot=0;tripExp(t).forEach(x=>{by[x.cat]=(by[x.cat]||0)+(+x.amt||0);tot+=+x.amt||0});(t.pts||[]).forEach(p=>{if(+p.cost){by[p.cat||'ziyaret']=(by[p.cat||'ziyaret']||0)+ +p.cost;tot+=+p.cost}});return{by,tot}}
function tripDays(t){if(!t.start)return[];const a=new Date(t.start+'T12:00'),b=new Date((t.end||t.start)+'T12:00'),r=[];for(let d=new Date(a);d<=b&&r.length<120;d.setDate(d.getDate()+1))r.push(d.toISOString().slice(0,10));return r}
function tripAgenda(t){S.events=(S.events||[]).filter(e=>e.trip!==t.id);const days=tripDays(t);
 days.forEach((k,i)=>S.events.push({id:uid(),title:'🧳 '+t.name+' · Gün '+(i+1)+'/'+days.length,date:k,time:'',remind:false,trip:t.id}));
 (t.pts||[]).forEach((p,i)=>{if(p.date)S.events.push({id:uid(),title:'📍 '+(p.name||'Durak '+(i+1))+' ('+t.name+')',date:p.date,time:p.time||'',remind:!!p.time,trip:t.id})});
 save();return S.events.filter(e=>e.trip===t.id).length}
function tripReport(t,kind){const T=tripTotals(t),days=tripDays(t),pts=t.pts||[],exp=tripExp(t);const end=kind==='son';
 const catRows=Object.entries(T.by).map(([k,v])=>`<tr><td>${CATS[k]||k}</td><td style="text-align:right">${tmoney(v,t)}</td></tr>`).join('');
 const stops=pts.map((p,i)=>`<tr><td>${i+1}</td><td>${tesc(p.name)}</td><td>${CATS[p.cat||'ziyaret']||''}</td><td>${tesc((p.date||'')+(p.time?' '+p.time:''))}</td>${end?`<td>${p.visited?'✔ Gidildi':'—'}</td>`:''}<td>${+p.cost?tmoney(p.cost,t):''}</td><td>${tesc(p.note||'')}${p.longnote?'<br>'+tesc(p.longnote).replace(/\n/g,'<br>'):''}</td></tr>`).join('');
 const ex=[...exp].sort((a,b)=>(a.date||'').localeCompare(b.date||'')).map(x=>`<tr><td>${tesc(x.date||'')}</td><td>${CATS[x.cat]||x.cat}</td><td>${tesc(x.desc)}</td><td style="text-align:right">${tmoney(x.amt,t)}</td></tr>`).join('');
 const mn=(t.mnotes||[]).map(m=>`<li>${tesc(m.text)} <small>(${m.lat.toFixed(4)}, ${m.lng.toFixed(4)})</small></li>`).join('');
 const lg=(t.log||[]).sort((a,b)=>(a.date||'').localeCompare(b.date||'')).map(x=>`<h4>${tesc(x.date||'')}</h4><p>${tesc(x.text).replace(/\n/g,'<br>')}</p>`).join('');
 const bt=+t.budget||0;const visited=pts.filter(p=>p.visited).length;
 let h=`<h1>${end?'🏁 Gezi sonu raporu':'🧭 Gezi planı raporu'} — ${tesc(t.name)}</h1><p><b>Tarih:</b> ${tesc(t.start||'—')} → ${tesc(t.end||'—')}${days.length?` (${days.length} gün)`:''}${t.total?` · <b>Rota:</b> ${fmtKm(t.total.d)} · ${fmtT(t.total.t)}`:''}</p>`;
 h+=`<h2>Duraklar</h2><table border="1" style="border-collapse:collapse;width:100%"><tr><th>#</th><th>Yer</th><th>Tür</th><th>Tarih</th>${end?'<th>Durum</th>':''}<th>${end?'Harcama':'Tahmini'}</th><th>Not</th></tr>${stops||'<tr><td colspan=7>Durak yok</td></tr>'}</table>`;
 if(end)h+=`<p><b>Ziyaret edilen:</b> ${visited} / ${pts.length}</p>`;
 h+=`<h2>${end?'Harcamalar':'Bütçe planı'}</h2>${ex?`<table border="1" style="border-collapse:collapse;width:100%"><tr><th>Tarih</th><th>Kalem</th><th>Açıklama</th><th>Tutar</th></tr>${ex}</table>`:'<p>Masraf kalemi girilmemiş.</p>'}<h3>Kalem toplamları</h3><table border="1" style="border-collapse:collapse">${catRows}<tr><th>Genel toplam</th><th style="text-align:right">${tmoney(T.tot,t)}</th></tr></table>`;
 if(bt)h+=`<p><b>Bütçe:</b> ${tmoney(bt,t)} · <b>${T.tot>bt?'Aşım':'Kalan'}:</b> ${tmoney(Math.abs(bt-T.tot),t)}${days.length?` · Günlük ortalama: ${tmoney(T.tot/days.length,t)}`:''}</p>`;
 if(mn)h+=`<h2>Harita notları</h2><ul>${mn}</ul>`;
 if(t.notes)h+=`<h2>Genel notlar / rehber</h2><p>${tesc(t.notes).replace(/\n/g,'<br>')}</p>`;
 if(end&&lg)h+=`<h2>Seyir günlüğü</h2>${lg}`;
 if(pts.length)h+=`<p><a href="https://www.google.com/maps/dir/${pts.map(p=>p.lat+','+p.lng).join('/')}">Rotayı Google Haritalar’da aç</a></p>`;return h}
function tripReportOut(t,kind){const h=tripReport(t,kind);choose('Rapor nereye?',[['Yeni belge olarak aç',()=>{const q=newKind('belge');q.title=(kind==='son'?'Gezi sonu raporu – ':'Gezi planı – ')+t.name;setHtml(q,h);save();toast('Rapor belge olarak oluşturuldu (Belgeler’de).')}],
 ['HTML dosyası indir (yazdırılabilir)',()=>{const a=el('a',{href:URL.createObjectURL(new Blob([`<!doctype html><meta charset=utf-8><title>${tesc(t.name)}</title><body style="font-family:Segoe UI,sans-serif;max-width:900px;margin:20px auto">${h}</body>`],{type:'text/html'})),download:(kind==='son'?'gezi-sonu-raporu-':'gezi-plani-')+t.name.replace(/[^\w\- ]+/g,'')+'.html'});a.click()}]])}
function tripEnhance(){const w=document.getElementById('tripw');if(!w||!window.__trip||w.dataset.enh)return;w.dataset.enh=1;const{t,map}=window.__trip;
 t.exp=t.exp||[];t.mnotes=t.mnotes||[];t.log=t.log||[];const touch=()=>{t.upd=Date.now();if(window.tripEnsure)tripEnsure(t);save()};
 // harita notları (raptiye) — v110c TripPins
 const TP=TripPins.install(t,map,touch);const drawMN=TP.draw,nb=TP.noteBtn;w.__nb=nb;let panel=null;window.__tripPanelRefresh=()=>{panel&&panel.refresh&&panel.refresh()};
 const open=tab=>{panel&&panel.close();panel=tripPanel(t,touch,drawMN,tab,w)};
 const tb=w.querySelector('.tb');const before=tb.lastElementChild;
 [nb,...TP.extra,btn('📓 Gezi defteri',()=>open('genel'),'Tarih, duraklar, harcamalar, günlük, rapor'),btn('🧭 Plan raporu',()=>tripReportOut(t,'plan')),btn('🏁 Gezi sonu raporu',()=>tripReportOut(t,'son')),btn('📅 Ajandaya ekle',()=>{const n=tripAgenda(t);toast(n?n+' etkinlik Ajanda’ya eklendi.':'Önce gezi tarihlerini (Gezi defteri → Genel) girin.')})].forEach(b=>tb.insertBefore(b,before));
 const cl=[...tb.querySelectorAll('button')].pop();const oc=cl.onclick;cl.onclick=function(){if(t.agSync)tripAgenda(t);panel&&panel.close();return oc&&oc.apply(this,arguments)}}
function tripPanel(t,touch,drawMN,tab,w){const p=el('div',{id:'tripd'});w.append(p);let cur=tab;
 const tabs=[['genel','🗓 Genel'],['duraklar','📍 Duraklar'],['harcama','💰 Harcamalar'],['notlar','📝 Notlar'],['gunluk','📔 Günlük']];
 const body=el('div',{className:'tbd'}),head=el('div',{className:'th'});p.append(head,body);
 const inp=(o,k,type='text',ph='')=>el('input',{type,value:o[k]??'',placeholder:ph,style:'width:100%',onchange:e=>{o[k]=type==='number'?(e.target.value===''?'':+e.target.value):e.target.value;touch()}});
 const lab=(tx,x)=>el('div',{},el('label',{textContent:tx}),x);
 const catSel=(o,k)=>el('select',{onchange:e=>{o[k]=e.target.value;touch();draw()}},...Object.entries(CATS).map(([a,b])=>el('option',{value:a,textContent:b,selected:(o[k]||'ziyaret')===a})));
 function draw(){head.textContent='';tabs.forEach(([k,n])=>head.append(el('button',{textContent:n,className:cur===k?'on':'',onclick:()=>{cur=k;draw()}})));head.append(el('span',{style:'flex:1'}),el('button',{textContent:'✕',onclick:()=>p.remove()}));body.textContent='';
  if(cur==='genel'){const T=tripTotals(t);body.append(el('div',{className:'r2'},lab('Başlangıç tarihi',inp(t,'start','date')),lab('Bitiş tarihi',inp(t,'end','date'))),el('div',{className:'r2'},lab('Bütçe',inp(t,'budget','number','0')),lab('Para birimi',el('select',{onchange:e=>{t.cur=e.target.value;touch();draw()}},...['₺','$','€','£'].map(c=>el('option',{textContent:c,selected:(t.cur||'₺')===c}))))),
   el('div',{className:'card'},el('b',{textContent:'Özet'}),el('p',{textContent:`Gün: ${tripDays(t).length||'—'} · Durak: ${(t.pts||[]).length} · Gidilen: ${(t.pts||[]).filter(x=>x.visited).length}`}),el('p',{textContent:`Toplam harcama: ${tmoney(T.tot,t)}${+t.budget?` · ${T.tot>t.budget?'Aşım':'Kalan'}: ${tmoney(Math.abs(t.budget-T.tot),t)}`:''}`})),
   el('label',{},el('input',{type:'checkbox',checked:!!t.agSync,onchange:e=>{t.agSync=e.target.checked;touch();if(t.agSync)toast(tripAgenda(t)+' etkinlik Ajanda’da.')}}),' Gezi tarihlerini Ajanda ile eşle (kapatırken güncelle)'),
   el('p',{},btn('📅 Şimdi Ajandaya ekle',()=>toast(tripAgenda(t)+' etkinlik Ajanda’ya eklendi.')),' ',btn('Ajandadan kaldır',()=>{S.events=(S.events||[]).filter(e=>e.trip!==t.id);save();toast('Kaldırıldı.')})))}
  if(cur==='duraklar'){if(!(t.pts||[]).length)body.append(el('p',{textContent:'Önce haritaya tıklayarak durak ekleyin.'}));(t.pts||[]).forEach((x,i)=>body.append(el('div',{className:'card'},el('b',{textContent:(i+1)+'. '+(x.name||'Durak')}),el('div',{className:'r2'},lab('Tür',catSel(x,'cat')),lab('Tahmini/harcanan tutar',inp(x,'cost','number'))),el('div',{className:'r2'},lab('Tarih',inp(x,'date','date')),lab('Saat',inp(x,'time','time'))),
   el('label',{},el('input',{type:'checkbox',checked:!!x.visited,onchange:e=>{x.visited=e.target.checked;touch()}}),' Gidildi / yapıldı'),lab('Ayrıntılı not (adres, rezervasyon, tavsiye…)',el('textarea',{value:x.longnote||'',style:'min-height:60px',onchange:e=>{x.longnote=e.target.value;touch()}})))))}
  if(cur==='harcama'){const T=tripTotals(t);const add=()=>{t.exp.push({id:uid(),date:new Date().toISOString().slice(0,10),cat:'yeme',desc:'',amt:''});touch();draw()};
   body.append(btn('＋ Masraf kalemi ekle',add),el('p',{style:'color:var(--muted)',textContent:'Yeme-içme, barınma, yolculuk, bilet… Durak tutarları da toplama dahildir.'}));
   t.exp.forEach(x=>body.append(el('div',{className:'card'},el('div',{className:'r2'},inp(x,'date','date'),catSel(x,'cat')),el('div',{style:'display:grid;grid-template-columns:1fr 110px 30px;gap:6px;margin-top:6px'},inp(x,'desc','text','Açıklama'),inp(x,'amt','number','Tutar'),el('button',{textContent:'✕',title:'Sil',onclick:()=>{t.exp=t.exp.filter(y=>y!==x);touch();draw()}})))));
   const tb=el('table');Object.entries(T.by).forEach(([k,v])=>tb.append(el('tr',{},el('td',{textContent:CATS[k]||k}),el('td',{style:'text-align:right',textContent:tmoney(v,t)}))));tb.append(el('tr',{},el('th',{textContent:'Toplam'}),el('th',{style:'text-align:right',textContent:tmoney(T.tot,t)})));body.append(el('div',{className:'card'},tb))}
  if(cur==='notlar'){body.append(lab('Genel notlar / gezi rehberi (görülecek yerler, yeme-içme önerileri, ipuçları, telefon…)',el('textarea',{value:t.notes||'',style:'min-height:220px',onchange:e=>{t.notes=e.target.value;touch()}})),el('p',{},btn('📝 Haritaya not bırak',()=>{p.remove();w.__nb&&w.__nb.click()})));
   body.append(el('b',{textContent:'Harita notları'}));if(!t.mnotes.length)body.append(el('p',{style:'color:var(--muted)',textContent:'Henüz yok. Üstteki “📝 Haritaya not” ile ekleyin.'}));t.mnotes.forEach(m=>body.append(el('div',{className:'card',style:'display:flex;gap:6px'},el('span',{style:'flex:1',textContent:'📝 '+m.text}),el('button',{textContent:'◎',onclick:()=>window.__trip.map.setView([m.lat,m.lng],15)}),el('button',{textContent:'✕',onclick:()=>{t.mnotes=t.mnotes.filter(x=>x!==m);touch();drawMN();draw()}}))))}
  if(cur==='gunluk'){body.append(el('p',{style:'color:var(--muted)',textContent:'Seyir günlüğü: her gün için yaşadıklarınızı yazın; “Gezi sonu raporu”na eklenir.'}),btn('＋ Günlük girişi',()=>{t.log.push({id:uid(),date:new Date().toISOString().slice(0,10),text:''});touch();draw()}));
   t.log.forEach(x=>body.append(el('div',{className:'card'},el('div',{style:'display:flex;gap:6px'},inp(x,'date','date'),el('span',{style:'flex:1'}),el('button',{textContent:'✕',onclick:()=>{t.log=t.log.filter(y=>y!==x);touch();draw()}})),el('textarea',{value:x.text||'',onchange:e=>{x.text=e.target.value;touch()}}))))}}
 p.refresh=draw;draw();return{close:()=>p.remove(),refresh:draw}}
{const o=tripWork;tripWork=async function(id){await o(id);try{tripEnhance()}catch(e){console.error(e)}}}
