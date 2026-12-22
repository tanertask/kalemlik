// 1.12.1: telefon düzeni — yazı alanı serbest kalsın, paneller çekmece olsun
(function(){
const st=document.createElement('style');st.textContent=`
@media(max-width:820px){
 .grip{display:none!important}
 #center{width:100%!important;min-width:0}
 #modes{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;overflow-y:hidden;height:44px!important;min-height:0!important;max-height:44px;gap:4px;padding:4px 6px!important;align-items:center;scrollbar-width:none}
 #modes::-webkit-scrollbar{display:none}
 #modes>button{flex:none;white-space:nowrap!important;padding:5px 10px!important;font-size:13px!important;height:34px;line-height:1.1}
 #modes>button .lbl{white-space:nowrap}
 #row{flex-direction:column!important;min-height:0}
 #col{width:100%!important;min-width:0;flex:1;min-height:0}
 #rail{order:-1;flex-direction:row!important;width:100%!important;height:40px!important;min-height:40px;overflow-x:auto;overflow-y:hidden;padding:2px 6px!important;gap:2px;border:0!important;border-bottom:1px solid var(--line)!important;align-items:center}
 #rail button{flex:none;width:36px!important;height:34px!important;margin:0!important}
 #dock,#g-dock{display:none!important}
 #qbar[hidden],#rail[hidden],#modes[hidden]{display:none!important}
 #qbar{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;overflow-y:hidden;height:46px;min-height:46px;max-height:46px;align-items:center;gap:4px;padding:4px 6px!important;scrollbar-width:none}
 #qbar::-webkit-scrollbar{display:none}
 #qbar>*,#qbar button,#qbar select{flex:none}
 #tabs{height:36px;min-height:36px}
 #scroll{flex:1;min-height:0}
 #editor{padding-left:14px!important;padding-right:14px!important}
 .mfab{bottom:128px!important;opacity:.6}
}`;document.head.append(st);
})();

// ---- minimal telefon menüsü: alt çubuk (Ana, Notlar, ＋, Ajanda, Menü) + açılır sayfa ----
(function(){
const mobile=()=>innerWidth<=820;
const st=document.createElement('style');st.textContent=`
#mnav,#msheet,#mback{display:none}
@media(max-width:820px){
 #menubar,#modes,#side,header #bSticky{display:none!important}
 header .sp,header #status{display:none}
 header #bSettings{font-size:0;padding:5px 9px}header #bSettings::before{content:'⚙';font-size:17px}
 header #bSync{padding:5px 8px;font-size:13px}
 main{padding-bottom:58px!important}
 #mnav{display:flex;position:fixed;left:0;right:0;bottom:0;height:58px;z-index:60;background:var(--panel,#fff);border-top:1px solid var(--line);align-items:stretch;justify-content:space-around;padding-bottom:env(safe-area-inset-bottom)}
 #mnav button{flex:1;border:0;background:none;box-shadow:none;margin:0;border-radius:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;color:var(--ink);min-height:0}
 #mnav button.on{color:var(--blue);font-weight:700}
 #mnav button .gl{font-size:20px;line-height:1}
 #mnav button.plus .gl{width:44px;height:44px;border-radius:50%;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center;font-size:26px;margin-top:-14px;box-shadow:0 4px 12px #0004}
 #mback{display:block;position:fixed;inset:0;z-index:70;background:#0006}
 #msheet{display:block;position:fixed;left:0;right:0;bottom:0;max-height:82vh;overflow:auto;z-index:71;background:var(--paper,#fff);color:var(--ink);border-radius:18px 18px 0 0;padding:14px 14px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px #0006}
 #msheet h4{margin:14px 0 8px;font-size:12px;letter-spacing:.7px;color:var(--muted);text-transform:uppercase}
 #msheet .tg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
 #msheet .tg button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 2px;font-size:11px;text-align:center;line-height:1.15;margin:0;min-height:62px;border-radius:12px}
 #msheet .tg button svg{width:22px;height:22px}
 #msheet .ls button{display:block;width:100%;text-align:left;margin:0 0 4px;padding:11px 12px;font-size:15px;border-radius:10px}
 #msheet .top{display:flex;gap:8px}#msheet .top button{flex:1;margin:0;padding:11px}
 body:not([data-mode=yazi]):not([data-mode=belge]):not([data-mode=tuval]):not([data-mode=harita]) .mfab{display:none!important}
}`;document.head.append(st);
const bar=document.createElement('div');bar.id='mnav';
const NAV=[['Ana','🏠',()=>{view.filter='all';view.q='';const s=$('#search');if(s)s.value='';setMode('ana')},['ana']],['Notlar','📝',()=>{if(!['yazi','belge','tuval'].includes(view.mode))setMode('yazi');document.body.classList.add('mlist')},['yazi','belge','tuval']],['','＋',e=>sheet('Oluştur',MENUS['Oluştur']()),[],1],['Ajanda','📅',()=>setMode('ajanda'),['ajanda']],['Menü','☰',()=>menuSheet(),[]]];
NAV.forEach(([t,g,f,modes,plus])=>{const b=document.createElement('button');if(plus)b.className='plus';b.innerHTML=`<span class="gl">${g}</span>${t?'<span>'+t+'</span>':''}`;b.dataset.m=modes.join(',');b.onclick=f;bar.append(b)});
document.body.append(bar);
const mark=()=>{document.body.dataset.mode=view&&view.mode||'';bar.querySelectorAll('button').forEach(b=>b.classList.toggle('on',(b.dataset.m||'').split(',').includes(view.mode)))};
setInterval(mark,500);
function close(){document.getElementById('msheet')?.remove();document.getElementById('mback')?.remove()}
function open(build){close();const bk=document.createElement('div');bk.id='mback';bk.onclick=close;const sh=document.createElement('div');sh.id='msheet';document.body.append(bk,sh);build(sh)}
function list(sh,items){const ls=document.createElement('div');ls.className='ls';(items||[]).forEach(x=>{if(!x||!x[0])return;const b=document.createElement('button');b.textContent=x[0].replace(/\s{2,}.*$/,'');b.onclick=()=>{close();setTimeout(()=>x[1](),50)};ls.append(b)});sh.append(ls)}
function sheet(title,items){open(sh=>{const h=document.createElement('h4');h.textContent=title;sh.append(h);list(sh,items)})}
function menuSheet(){open(sh=>{
 const top=document.createElement('div');top.className='top';
 const mk=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{close();setTimeout(f,50)};top.append(b)};
 mk('⚙ Ayarlar',()=>openSettings());mk('☁ Eşitle',()=>document.getElementById('bSync')?.click());sh.append(top);
 const sec=(t,els)=>{const h=document.createElement('h4');h.textContent=t;sh.append(h);const g=document.createElement('div');g.className='tg';els.forEach(b=>g.append(b));sh.append(g)};
 const tile=(label,ic,f)=>{const b=document.createElement('button');b.innerHTML=(ic||'')+'<span>'+label+'</span>';b.onclick=()=>{close();setTimeout(f,50)};return b};
 sec('Bölümler',[...document.querySelectorAll('#modes>button')].map(m=>tile(m.textContent.trim(),(m.querySelector('svg')||{outerHTML:''}).outerHTML,()=>m.click())));
 sec('Kısayollar',[...document.querySelectorAll('#side>.rl:not(.new)')].map(m=>tile((m.title||m.textContent).replace(/\s*\(.*\)/,''),(m.querySelector('svg')||{outerHTML:''}).outerHTML,()=>m.click())));
 ['Düzenle','Yerleştir','Dönüştür','Keşfet','Görünüm','Sistem'].forEach(k=>{if(k==='Görünüm'||k==='Sistem')return;try{const it=MENUS[k]();const h=document.createElement('h4');h.textContent=k;sh.append(h);list(sh,it)}catch(e){}});
 const h=document.createElement('h4');h.textContent='Diğer';sh.append(h);list(sh,[...MENUS['Sistem']().filter(x=>x&&!/Ayarlar/.test(x[0])),['📌 Yapışkan not',()=>document.getElementById('bSticky')?.click()]]);
})}
})();
