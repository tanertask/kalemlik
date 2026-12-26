'use strict';
// ===== 1.19: panel düzeni — kenar sekmeleri kalktı, düğmeler yan kolonlarda; dar pencerede panellar kapalı çekmece; alt panel =====
(()=>{
const NARROW=()=>innerWidth<=820;
document.head.append(el('style',{textContent:`
#tabList,#tabInfo,#menuTab{display:none!important}
.edgeHide{top:6px!important;bottom:auto!important;width:22px!important;height:22px!important;font-size:12px!important;border-radius:7px!important;opacity:.8}
#hideList{right:6px!important;left:auto!important}#hideInfo{left:6px!important;right:auto!important}
#side .tg,#rail .tg{position:relative}
#side .tg.on,#rail .tg.on{background:var(--accent-soft,#e7ecff);box-shadow:inset 0 0 0 2px var(--accent,#5468E7)}
#menuPanel{width:min(320px,88vw)!important}
@media(max-width:820px){
 body #list{position:fixed!important;left:0;bottom:58px;z-index:40;background:var(--panel,#fff);box-shadow:4px 0 18px #0004;transition:transform .2s;top:46px!important;width:min(80vw,300px)!important;transform:translateX(-105%);display:block!important}
 body.mlist #list{transform:none!important}
 body #info{position:fixed!important;right:0;bottom:58px;z-index:40;background:var(--panel,#fff);box-shadow:-4px 0 18px #0004;transition:transform .2s;top:46px!important;width:min(80vw,290px)!important;transform:translateX(105%);display:block!important}
 body.minfo #info{transform:none!important}
 body.mdock #dock{display:flex!important;position:fixed;left:0;right:0;bottom:58px;height:44vh;z-index:45;box-shadow:0 -8px 22px #0004;background:var(--panel,#fff)}
 #menuPanel{top:46px!important;width:min(290px,86vw)!important}
}
`}));
// dar pencerede: alt panel ve sağ panel bu düğmelerle çekmece olarak açılır
{const t0=toggleMod;toggleMod=function(k){if(NARROW()&&(k==='dock'||k==='right'||k==='list')){const c={dock:'mdock',right:'minfo',list:'mlist'}[k];document.body.classList.toggle(c);syncTg();return}return t0.apply(this,arguments)}}
function infoOpen(){return NARROW()?document.body.classList.contains('minfo'):!S.ui.infoHide}
function listOpen(){return NARROW()?document.body.classList.contains('mlist'):!S.ui.listHide}
function togList(){if(NARROW()){document.body.classList.toggle('mlist');document.body.classList.remove('minfo')}else{(S.ui.listHide?$('#tabList'):$('#hideList'))&&(S.ui.listHide?$('#tabList'):$('#hideList')).click()}setTimeout(syncTg,30)}
function togInfo(){if(NARROW()){document.body.classList.toggle('minfo');document.body.classList.remove('mlist')}else{(S.ui.infoHide?$('#tabInfo'):$('#hideInfo'))&&(S.ui.infoHide?$('#tabInfo'):$('#hideInfo')).click()}setTimeout(syncTg,30)}
function togMenu(){const p=$('#menuPanel');if(p&&!p.hidden){window.__closeMenu&&__closeMenu()}else{const t=$('#menuTab');t&&t.click()}setTimeout(syncTg,30)}
function syncTg(){const m=$('#menuPanel');const set=(id,on)=>{const b=$(id);b&&b.classList.toggle('on',!!on)};set('#bListTog',listOpen());set('#bInfoTog',infoOpen());set('#bMenuTog',m&&!m.hidden)}
function ensure(){const side=$('#side'),rail=$('#rail');
 if(side&&!$('#bListTog')){const b=btn('',togList,'Not listesini göster / gizle');b.id='bListTog';b.className='rl tg';b.innerHTML=svg('panel-left')||'☰';b.title='Not listesini göster / gizle';side.prepend(b)}
 document.querySelectorAll('#hideList,#hideInfo').forEach(x=>x.textContent='✕');
 if(rail&&!$('#bInfoTog')){const a=btn('',togInfo,'Sağ paneli göster / gizle');a.id='bInfoTog';a.className='tg';a.innerHTML=svg('panel-right')||'ℹ';a.title='Sağ paneli göster / gizle';const m=btn('',togMenu,'Menü panelini aç');m.id='bMenuTog';m.className='tg';m.innerHTML=svg('menu')||'☰';m.title='Menü panelini aç / kapat';rail.prepend(a,m)}
 syncTg()}
{const s0=show;show=function(){const r=s0.apply(this,arguments);try{ensure()}catch(e){console.error(e)}return r}}
{const st=start;start=function(){const r=st.apply(this,arguments);document.body.classList.remove('minfo','mlist','mdock');setTimeout(ensure,200);return r}}
document.addEventListener('click',()=>setTimeout(syncTg,60),true);
addEventListener('resize',()=>{document.body.classList.remove('minfo','mlist','mdock');syncTg()});
})();
