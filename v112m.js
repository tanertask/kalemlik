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
