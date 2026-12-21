// ===== 1.10b: Tuval — cetvel, ölçü (boyut verme), ölçek ayarı, el yazısı → metin =====
document.head.append(el('style',{textContent:`
#rulH,#rulV{position:fixed;z-index:25;background:var(--panel);pointer-events:none;border:0}
#hwsel{position:fixed;z-index:26;cursor:crosshair;background:#2f5bd012}
#hwbox{position:fixed;border:2px dashed #E4527C;background:#e4527c1a;z-index:27;pointer-events:none}
#drawbar .tsel{height:32px}
#drawbar button.on{outline:0}
`}));
const MMPX=96/25.4;
const rU=()=>(S.ui&&S.ui.ru)||'mm';
const pxmm=()=>{const p=page();return(p&&p.pxmm)||MMPX};
const fmtLen=px=>{const mm=px/pxmm(),u=rU();if(u==='px')return Math.round(px)+' px';if(u==='cm')return (mm/10).toLocaleString('tr-TR',{maximumFractionDigits:2})+' cm';return mm.toLocaleString('tr-TR',{maximumFractionDigits:1})+' mm'};
// ölçü çizgisi
{const o=drawStroke;drawStroke=function(s){if(s.tool!=='dim')return o(s);
 const a=s.pts[0],b=s.pts[1]||s.pts[0];ctx.save();ctx.strokeStyle=ctx.fillStyle=s.color;ctx.lineWidth=Math.max(1.5,s.w/2);ctx.lineCap='round';
 const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(L<2){ctx.restore();return}
 const ux=dx/L,uy=dy/L,nx=-uy,ny=ux,t=7;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
 [a,b].forEach(q=>{ctx.moveTo(q[0]+nx*t,q[1]+ny*t);ctx.lineTo(q[0]-nx*t,q[1]-ny*t)});
 for(const [q,d] of [[a,1],[b,-1]]){const h=9;ctx.moveTo(q[0],q[1]);ctx.lineTo(q[0]+d*ux*h+nx*h/3,q[1]+d*uy*h+ny*h/3);ctx.moveTo(q[0],q[1]);ctx.lineTo(q[0]+d*ux*h-nx*h/3,q[1]+d*uy*h-ny*h/3)}
 ctx.stroke();const txt=fmtLen(L),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;ctx.font='bold 14px "Segoe UI",sans-serif';const w=ctx.measureText(txt).width+12;
 ctx.translate(mx+nx*14,my+ny*14);let ang=Math.atan2(dy,dx);if(ang>Math.PI/2||ang<-Math.PI/2)ang+=Math.PI;ctx.rotate(ang);
 ctx.fillStyle='#fffffff0';ctx.fillRect(-w/2,-10,w,20);ctx.strokeRect(-w/2,-10,w,20);ctx.fillStyle=s.color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,0,1);ctx.restore()}}
// cetvel
const rH=el('canvas',{id:'rulH'}),rV=el('canvas',{id:'rulV'});document.body.append(rH,rV);let ms=null;
function rulers(){const on=S&&S.ui&&S.ui.ruler&&view.mode==='tuval'&&!$('#draw').hidden&&page();rH.style.display=rV.style.display=on?'block':'none';if(!on)return;
 const d=$('#draw').getBoundingClientRect(),c=cv.getBoundingClientRect(),T=22,sc=c.width/cv.width,u=rU(),css=getComputedStyle(document.body);const ink=css.getPropertyValue('--ink')||'#222',bgc=css.getPropertyValue('--panel')||'#fff';
 const sbw=($('#draw').offsetWidth-$('#draw').clientWidth),sbh=($('#draw').offsetHeight-$('#draw').clientHeight);
 const W=d.width-T-sbw,H=d.height-T-sbh;rH.style.left=(d.left+T)+'px';rH.style.top=d.top+'px';rH.width=Math.max(1,W);rH.height=T;rV.style.left=d.left+'px';rV.style.top=(d.top+T)+'px';rV.width=T;rV.height=Math.max(1,H);
 const ppm=pxmm()*sc; // ekranda 1 mm kaç piksel
 let majorMm,minorMm,labelDiv=1,suffix='';if(u==='px'){majorMm=100/pxmm();minorMm=10/pxmm();}else{majorMm=u==='cm'?10:10;minorMm=ppm>=4?1:5;if(ppm<1.6)majorMm=50}
 const draw=(cvs,horiz)=>{const g=cvs.getContext('2d');g.clearRect(0,0,cvs.width,cvs.height);g.fillStyle=bgc.trim()||'#fff';g.fillRect(0,0,cvs.width,cvs.height);g.strokeStyle=g.fillStyle=ink.trim()||'#222';g.font='10px "Segoe UI",sans-serif';g.lineWidth=1;
  const origin=horiz?(c.left-(d.left+T)):(c.top-(d.top+T)),len=horiz?cvs.width:cvs.height;
  const start=Math.floor((-origin)/ppm/minorMm)*minorMm,end=(len-origin)/ppm;
  for(let mm=Math.max(0,start);mm<=end+minorMm;mm+=minorMm){const pos=Math.round(origin+mm*ppm)+.5;if(pos<0||pos>len)continue;const idx=Math.round(mm/minorMm),maj=Math.abs(mm/majorMm-Math.round(mm/majorMm))<1e-6;
   const mid=u!=='px'&&Math.abs(mm/5-Math.round(mm/5))<1e-6&&minorMm===1;const h=maj?T:mid?T*.55:T*.32;g.beginPath();if(horiz){g.moveTo(pos,T);g.lineTo(pos,T-h)}else{g.moveTo(T,pos);g.lineTo(T-h,pos)}g.stroke();
   if(maj){const lab=u==='px'?Math.round(mm*pxmm()):u==='cm'?Math.round(mm/10):Math.round(mm);g.save();if(horiz){g.fillText(lab,pos+2,10)}else{g.translate(10,pos+2);g.rotate(-Math.PI/2);g.fillText(lab,0,0)}g.restore()}}
  if(ms){g.strokeStyle='#E4527C';g.beginPath();if(horiz){const x=ms[0]-(d.left+T);g.moveTo(x+.5,0);g.lineTo(x+.5,T)}else{const y=ms[1]-(d.top+T);g.moveTo(0,y+.5);g.lineTo(T,y+.5)}g.stroke()}
  g.strokeStyle='#8a93bb';g.strokeRect(.5,.5,cvs.width-1,cvs.height-1)};
 draw(rH,true);draw(rV,false)}
let rq=0;const rulersSoon=()=>{cancelAnimationFrame(rq);rq=requestAnimationFrame(rulers)};
$('#draw').addEventListener('scroll',rulersSoon);addEventListener('resize',rulersSoon);cv.addEventListener('pointermove',e=>{ms=[e.clientX,e.clientY];if(S.ui&&S.ui.ruler)rulersSoon()});
// ölçek ayarı
function calibrate(c){const L=Math.hypot(c.pts[1][0]-c.pts[0][0],c.pts[1][1]-c.pts[0][1]);if(L<5){toast('Çizgi çok kısa.');return}
 ask('Bu çizginin gerçek uzunluğu kaç '+(rU()==='cm'?'cm':'mm')+'?',{value:''}).then(v=>{const n=parseFloat(String(v||'').replace(',','.'));if(!(n>0))return;const mm=rU()==='cm'?n*10:n;const p=page();p.pxmm=L/mm;save();paint();rulersSoon();toast('Ölçek ayarlandı: 1 mm = '+p.pxmm.toFixed(2)+' px. Ölçüler buna göre gösterilir.')})}
{const old=cv.onpointerup;cv.onpointerup=cv.onpointercancel=e=>{if(window.__cal&&cur&&cur.tool==='dim'){const c=cur;cur=null;window.__cal=false;paint();setTool('pen');calibrate(c);return}return old.call(cv,e)}}
// ---------- el yazısı → metin ----------
let hwOverlay=null;
async function hwRecognize(r){ // r: tuval koordinatlarında {x,y,w,h}
 paint();const pad=16,x=Math.max(0,Math.floor(r.x-pad)),y=Math.max(0,Math.floor(r.y-pad)),w=Math.min(cv.width-x,Math.ceil(r.w+pad*2)),h=Math.min(cv.height-y,Math.ceil(r.h+pad*2));
 const k=Math.min(3,Math.max(1.2,1400/Math.max(w,h)));const o=document.createElement('canvas');o.width=Math.round(w*k);o.height=Math.round(h*k);const g=o.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,o.width,o.height);
 const t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').drawImage(cv,x,y,w,h,0,0,w,h);const im=t.getContext('2d').getImageData(0,0,w,h),d=im.data;for(let i=0;i<d.length;i+=4){const ink=d[i+3]>40;d[i]=d[i+1]=d[i+2]=ink?0:255;d[i+3]=255}t.getContext('2d').putImageData(im,0,0);
 g.imageSmoothingEnabled=true;g.drawImage(t,0,0,o.width,o.height);
 // çizgileri biraz kalınlaştır
 g.globalCompositeOperation='darken';g.drawImage(o,1,0);g.drawImage(o,0,1);
 const text=await ocrImage(o.toDataURL('image/png'));if(text===null)return;
 if(!text.trim()){toast('Metin tanınamadı. Daha büyük ve ayrık yazmayı ya da daha kalın kalem seçmeyi deneyin.');return}
 ocrResult(text,'El yazısı')}
function hwSelect(){if(hwOverlay)return;const d=$('#draw').getBoundingClientRect();const ov=el('div',{id:'hwsel'});ov.style.cssText+=`left:${d.left}px;top:${d.top}px;width:${d.width}px;height:${d.height}px`;document.body.append(ov);hwOverlay=ov;toast('Metne çevrilecek el yazısının çevresini sürükleyerek seçin. (Esc: vazgeç)');
 let box=null,sx=0,sy=0;const done=()=>{ov.remove();box&&box.remove();hwOverlay=null;removeEventListener('keydown',esc,true)};const esc=e=>{if(e.key==='Escape')done()};addEventListener('keydown',esc,true);
 ov.onpointerdown=e=>{ov.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;box=el('div',{id:'hwbox'});document.body.append(box)};
 ov.onpointermove=e=>{if(!box)return;const x=Math.min(sx,e.clientX),y=Math.min(sy,e.clientY);Object.assign(box.style,{left:x+'px',top:y+'px',width:Math.abs(e.clientX-sx)+'px',height:Math.abs(e.clientY-sy)+'px'})};
 ov.onpointerup=e=>{if(!box)return;const c=cv.getBoundingClientRect(),sc=cv.width/c.width,x=Math.min(sx,e.clientX),y=Math.min(sy,e.clientY),w=Math.abs(e.clientX-sx),h=Math.abs(e.clientY-sy);done();if(w<8||h<8)return;hwRecognize({x:(x-c.left)*sc,y:(y-c.top)*sc,w:w*sc,h:h*sc})}}
function hwAll(){const p=page();const st=(p.strokes||[]).filter(s=>!['erase','mark','img','dim'].includes(s.tool)&&s.pts&&s.pts.length);if(!st.length){toast('Tuvalde çevrilecek çizim yok.');return}
 let x1=1e9,y1=1e9,x2=0,y2=0;st.forEach(s=>{s.pts.forEach(q=>{x1=Math.min(x1,q[0]);y1=Math.min(y1,q[1]);x2=Math.max(x2,q[0]);y2=Math.max(y2,q[1])});if(s.tool==='text'){const fs=14+s.w*3,q=s.pts[0];y1=Math.min(y1,q[1]-fs);x2=Math.max(x2,q[0]+String(s.text).length*fs*.62);y2=Math.max(y2,q[1]+fs*.3)}});hwRecognize({x:x1,y:y1,w:x2-x1,h:y2-y1})}
window.hwAll=hwAll;window.hwSelect=hwSelect;
// ---------- çubuk düğmeleri ----------
function drawbarPlus(){const bar=$('#drawbar');if(!bar||bar.querySelector('#bRuler'))return;
 const rb_=el('button',{id:'bRuler',title:'Kenar cetvellerini aç / kapat',textContent:'📏 Cetvel',onclick:()=>{S.ui.ruler=!S.ui.ruler;save();syncDrawbar();rulers()}});
 const un=el('select',{className:'tsel',id:'rUnit',title:'Ölçü birimi',onchange:e=>{S.ui.ru=e.target.value;save();paint();rulers()}},...[['mm','mm'],['cm','cm'],['px','piksel']].map(([v,n])=>el('option',{value:v,textContent:n})));
 const dm=el('button',{id:'bDim',title:'Ölçü ver: iki nokta arasını sürükleyin, mesafe yazılır',textContent:'📐 Ölçü',onclick:()=>{window.__cal=false;setTool('dim');syncDrawbar()}});
 dm.dataset.tool2='dim';
 const cb=el('button',{title:'Bilinen bir uzunluğu çizip gerçek değerini girin; tüm ölçüler buna göre hesaplanır',textContent:'⚖ Ölçek ayarla',onclick:()=>{window.__cal=true;setTool('dim');toast('Gerçek uzunluğunu bildiğiniz bir mesafeyi çizgiyle işaretleyin.')}});
 const hw=el('button',{title:'El yazısını metne çevir',textContent:'✍ El yazısı → metin',onclick:e=>ctxMenu({clientX:e.clientX,clientY:e.clientY+10,preventDefault(){},stopPropagation(){}},[['Alan seç (sürükle)…',hwSelect],['Tuvaldeki tüm çizimi çevir',hwAll]])});
 const sa=el('button',{title:'Tuvaldeki ölçü çizgilerini sil',textContent:'Ölçüleri sil',onclick:()=>{const p=page();if(!p)return;const n=p.strokes.filter(s=>s.tool==='dim').length;if(!n){toast('Ölçü yok.');return}p.strokes=p.strokes.filter(s=>s.tool!=='dim');touch();paint();toast(n+' ölçü silindi.')}});
 bar.append(el('span',{style:'width:10px'}),rb_,un,dm,cb,sa,hw)}
function syncDrawbar(){const r=$('#bRuler');if(r)r.classList.toggle('on',!!S.ui.ruler);const u=$('#rUnit');if(u)u.value=rU();const d=$('#bDim');if(d)d.classList.toggle('on',tool==='dim')}
{const st=setTool;setTool=function(t){st(t);syncDrawbar()}}
{const o=show;show=function(){o.apply(this,arguments);drawbarPlus();syncDrawbar();rulersSoon();setTimeout(rulers,150)}}
