// 1.11: PWA kaydı + telefon düzeni
(function(){
const isHost=!!(window.chrome&&window.chrome.webview);
if(!isHost&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){navigator.serviceWorker.register('sw.js').catch(()=>{})}
let ip=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ip=e});
window.pwaInstall=async()=>{if(ip){ip.prompt();ip=null}else toast('Chrome menüsünden “Ana ekrana ekle / Uygulamayı yükle” seçin')};
if(!isHost){const o=MENUS['Sistem'];MENUS['Sistem']=()=>[...o(),['📱 Uygulamayı telefona/bilgisayara yükle',window.pwaInstall]]}
const st=document.createElement('style');st.textContent=`
.mfab{display:none}
@media(max-width:820px){
 html,body{overscroll-behavior:none}
 header{padding:6px 8px;gap:6px;flex-wrap:nowrap;overflow-x:auto}
 header b{font-size:15px;margin:0}
 header #search{min-width:70px;max-width:none;flex:1}
 header .sp,#status,#bBackup,#bRestore,#bTheme{display:none}
 header button{padding:5px 8px}
 #menubar{overflow-x:auto;white-space:nowrap;flex-wrap:nowrap}
 main{position:relative;padding-bottom:58px}
 #work{min-width:0!important;width:100%}
 #list{position:fixed;left:0;top:0;bottom:58px;width:min(86vw,330px)!important;z-index:40;background:var(--panel,#fff);box-shadow:4px 0 18px #0004;transform:translateX(-105%);transition:transform .2s;display:block!important}
 body.mlist #list{transform:none}
 #info{position:fixed;right:0;top:0;bottom:58px;width:min(88vw,340px)!important;z-index:40;background:var(--panel,#fff);box-shadow:-4px 0 18px #0004;transform:translateX(105%);transition:transform .2s;display:block!important}
 body.minfo #info{transform:none}
 body.off-right #info{display:block!important}
 #side,body.rail #side{position:fixed;left:0;right:0;bottom:0;top:auto;width:100%!important;height:58px;z-index:50;display:flex!important;flex-direction:row;align-items:center;overflow-x:auto;overflow-y:hidden;padding:4px 6px;gap:6px;background:var(--panel,#fff);border-top:1px solid var(--line,#ddd);padding-bottom:calc(4px + env(safe-area-inset-bottom))}
 body.rail #side>*,#side>*{flex:none;width:48px!important;min-width:48px}
 body.rail #side .rl{height:44px!important;margin:0!important}
 body.rail #side .rl.new{height:44px!important;margin:0 6px 0 0!important}
 body.rail #side .rl.on{box-shadow:inset 0 -3px 0 var(--blue)!important}
 #side hr,#side .sep{display:none}
 .mfab{display:flex;position:fixed;z-index:45;bottom:70px;width:34px;height:34px;border-radius:50%;align-items:center;justify-content:center;background:#17233B;color:#fff;border:0;font-size:16px;opacity:.85}
 #mfL{left:4px}#mfR{right:4px}
 #ribbon{overflow-x:auto}
 #tripw .main{flex-direction:column}#tripw .side{width:100%!important;max-height:35vh}
 .kd,dialog{max-width:96vw!important}
 button,select,input{min-height:34px}
 .leaflet-control-zoom{display:none}
 #mind{position:relative}
 .ag{grid-template-columns:minmax(0,1fr)!important;padding:8px!important}
 .week{grid-template-columns:repeat(7,minmax(120px,1fr))!important;overflow-x:auto}
 #cork .surface{min-width:900px!important}
 #cork .tools{flex-wrap:nowrap!important;overflow-x:auto;white-space:nowrap}
 #cork .tools>*{flex:none}
 #mind .m2l,#mind .m2r{position:absolute;top:0;bottom:0;z-index:30;width:min(84vw,320px)!important;box-shadow:0 0 18px #0005;transition:transform .2s}
 #mind .m2l{left:0;transform:translateX(-105%)}#mind .m2r{right:0;transform:translateX(105%)}
 #mind.showL .m2l,#mind.showR .m2r{transform:none}
 #mind .rz{display:none}
 #mind .m2c{width:100%!important;flex:1}
 .m2tb,.m2tabs{overflow-x:auto;white-space:nowrap;flex-wrap:nowrap}
 #nav,#tabs,.modes{overflow-x:auto;flex-wrap:nowrap}
}
@media(display-mode:standalone){header{padding-top:max(6px,env(safe-area-inset-top))}}
`;document.head.append(st);
const mk=(id,t,cls)=>{const b=document.createElement('button');b.id=id;b.className='mfab';b.textContent=t;b.onclick=()=>{const md=document.querySelector('#mind');if(md&&md.getClientRects().length){const c=cls==='mlist'?'showL':'showR',o=md.classList.contains(c);md.classList.remove('showL','showR');if(!o)md.classList.add(c);return}const o=document.body.classList.contains(cls);document.body.classList.remove('mlist','minfo');if(!o)document.body.classList.add(cls)};document.body.append(b)};
mk('mfL','☰','mlist');mk('mfR','ⓘ','minfo');
document.addEventListener('click',e=>{if(innerWidth<=820&&!e.target.closest('#list,#info,.mfab,#side')){document.body.classList.remove('mlist','minfo')}else if(innerWidth<=820&&e.target.closest('#list .item,#list li,#list [data-id]')){setTimeout(()=>document.body.classList.remove('mlist'),150)}},true);
})();
