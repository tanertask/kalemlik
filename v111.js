// 1.11: Google Drive senkron + paylaşım (web/PWA: Google Identity; masaüstü: sistem tarayıcısı + 127.0.0.1)
(function(){
const SCOPE='https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/drive.file';
const SYNCNAME='kalemlik-senkron.json';
const G=()=>{S.ui=S.ui||{};return S.ui.g=S.ui.g||{}};
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const rnd=n=>b64u(crypto.getRandomValues(new Uint8Array(n)));
const isHost=!!(window.chrome&&window.chrome.webview);
let pend=null,busy=false,dirty=false,lastErr='',endAt=0;
const setStatus=t=>{const s=document.getElementById('gstat');if(s)s.textContent=t};

function loadGIS(){return new Promise((ok,no)=>{if(window.google&&google.accounts&&google.accounts.oauth2)return ok();const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=ok;s.onerror=()=>no(new Error('Google giriş kütüphanesi yüklenemedi (internet?)'));document.head.append(s)})}
async function tokenPost(params){const g=G();if(g.secret)params.client_secret=g.secret;const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(params)});const j=await r.json();if(!r.ok)throw new Error(j.error_description||j.error||'Token alınamadı');return j}
function keep(j){const g=G();g.tok=j.access_token;g.exp=Date.now()+(j.expires_in||3600)*1000-60000;if(j.refresh_token)g.refresh=j.refresh_token;save()}

async function connect(){
 const g=G();if(!g.cid)throw new Error('Önce Client ID girin');
 if(isHost){
  const ver=rnd(48),ch=b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ver))),state=rnd(12);
  const res=await new Promise((ok,no)=>{pend={ok,no,ver,state};post({type:'gauth',cid:g.cid,challenge:ch,scope:SCOPE,state,verifier:ver,secret:g.secret||''});setTimeout(()=>{if(pend){pend=null;no(new Error('Süre doldu'))}},190000)});
  if(res.error||!res.access)throw new Error(res.error||'Giriş iptal edildi');
  keep({access_token:res.access,refresh_token:res.refresh,expires_in:res.expires});
 }else{
  await loadGIS();
  await new Promise((ok,no)=>{const tc=google.accounts.oauth2.initTokenClient({client_id:g.cid,scope:SCOPE,callback:r=>{if(r.error)no(new Error(r.error_description||r.error));else{keep({access_token:r.access_token,expires_in:r.expires_in});ok()}},error_callback:e=>no(new Error(e&&e.message||'Giriş iptal edildi'))});tc.requestAccessToken({prompt:g.tok?'':'consent'})});
 }
 g.on=true;save();
}
if(isHost)window.chrome.webview.addEventListener('message',e=>{const d=e.data;if(d&&d.type==='gauthResult'&&pend){const p=pend;pend=null;if(d.error&&!d.access)p.no(new Error(d.error));else p.ok(d)}});

async function token(interactive){
 const g=G();if(g.tok&&g.exp>Date.now())return g.tok;
 if(g.refresh){try{keep(await tokenPost({grant_type:'refresh_token',refresh_token:g.refresh,client_id:g.cid}));return g.tok}catch(e){g.refresh=null}}
 if(!g.on&&!interactive)throw new Error('Google hesabı bağlı değil');
 if(!isHost&&!interactive){ // web: sessiz yenilemeyi dene
  try{await loadGIS();await new Promise((ok,no)=>{const tc=google.accounts.oauth2.initTokenClient({client_id:g.cid,scope:SCOPE,callback:r=>r.error?no(new Error(r.error)):(keep({access_token:r.access_token,expires_in:r.expires_in}),ok()),error_callback:()=>no(new Error('oturum'))});tc.requestAccessToken({prompt:''})});return g.tok}catch(e){throw new Error('Oturum süresi doldu; Ayarlar’dan “Yeniden bağlan” deyin')}
 }
 await connect();return g.tok;
}
async function api(url,opt,interactive){const t=await token(interactive);opt=opt||{};opt.headers=Object.assign({Authorization:'Bearer '+t},opt.headers||{});const r=await fetch(url,opt);if(r.status===401){G().tok=null;throw new Error('Yetki hatası (401)')}if(!r.ok){let m='';try{m=(await r.json()).error.message}catch(e){}throw new Error('Drive '+r.status+' '+m)}return r}

// --- birleştirme ---
const ts=o=>o&&typeof o==='object'?(o.updated||o.upd||o.modified||o.mtime||0):0;
function merge(loc,rem){
 let changed=false;
 for(const k of Object.keys(rem)){
  if(k==='ui'||k==='v')continue;
  const a=loc[k],b=rem[k];
  if(a===undefined){loc[k]=b;changed=true;continue}
  if(Array.isArray(a)&&Array.isArray(b)&&[...a,...b].every(x=>x&&typeof x==='object'&&x.id)){
   const m=new Map(a.map(x=>[x.id,x]));
   for(const y of b){const x=m.get(y.id);if(!x){m.set(y.id,y);changed=true}else if(ts(y)>ts(x)){m.set(y.id,y);changed=true}}
   loc[k]=[...m.values()];
  }
 }
 return changed;
}
function payload(){const c=Object.assign({},S);delete c.ui;c.syncAt=Date.now();return JSON.stringify(c)}

async function findFile(){
 const r=await api('https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q='+encodeURIComponent("name='"+SYNCNAME+"'")+'&fields=files(id,modifiedTime)');
 const j=await r.json();return j.files&&j.files[0]}
async function upload(id,body){
 const meta=id?{}:{name:SYNCNAME,parents:['appDataFolder']};
 const init=await api('https://www.googleapis.com/upload/drive/v3/files'+(id?'/'+id:'')+'?uploadType=resumable&fields=id',{method:id?'PATCH':'POST',headers:{'Content-Type':'application/json; charset=UTF-8'},body:JSON.stringify(meta)});
 const loc=init.headers.get('Location');if(!loc)throw new Error('Yükleme başlatılamadı');
 const up=await fetch(loc,{method:'PUT',headers:{'Content-Type':'application/json'},body});if(!up.ok)throw new Error('Yükleme '+up.status);
 return (await up.json()).id}

async function syncNow(interactive){
 if(busy)return;if(!G().on){setStatus('Önce “Bağlan / Yeniden bağlan” düğmesiyle Google’a bağlanın');return}busy=true;dirty=false;setStatus('Eşitleniyor…');
 try{
  const g=G();let f=await findFile(),changed=false;
  if(f){const rem=await (await api('https://www.googleapis.com/drive/v3/files/'+f.id+'?alt=media')).json();changed=merge(S,rem)}
  g.fileId=await upload(f&&f.id,payload());g.last=Date.now();lastErr='';
  if(changed){write();setStatus('✓ Eşitlendi, yeni veriler alındı. Yenileniyor…');setTimeout(()=>location.reload(),600)}
  else{save();setStatus('✓ Eşitlendi · '+new Date(g.last).toLocaleTimeString('tr-TR'))}
 }catch(e){lastErr=e.message;setStatus('⚠ '+e.message);if(interactive)toast('Senkron: '+e.message)}
 busy=false;endAt=Date.now();dirty=false;
}

// --- paylaşım: not Google Dokümanı olarak yüklenir, bağlantıya sahip olan görüntüler ---
async function shareCurrent(){
 const p=page&&page();if(!p){toast('Önce bir sayfa açın');return}
 if(!G().cid){toast('Önce Ayarlar’dan Google bağlantısını kurun');gSettings();return}
 try{
  toast('Drive’a yükleniyor…');
  const html='<html><head><meta charset="utf-8"><title>'+esc(p.title||'Not')+'</title></head><body><h1>'+esc(p.title||'Not')+'</h1>'+clean(p.html||'')+'</body></html>';
  const bd='kalemlik'+rnd(6),meta={name:(p.title||'Not')+' (Kalemlik)',mimeType:'application/vnd.google-apps.document'};
  const body='--'+bd+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(meta)+'\r\n--'+bd+'\r\nContent-Type: text/html; charset=UTF-8\r\n\r\n'+html+'\r\n--'+bd+'--';
  const r=await api('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,webViewLink',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+bd},body},true);
  const f=await r.json();
  await api('https://www.googleapis.com/drive/v3/files/'+f.id+'/permissions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role:'reader',type:'anyone'})});
  p.shareUrl=f.webViewLink;save();
  try{await navigator.clipboard.writeText(f.webViewLink)}catch(e){}
  kd(d=>{d.append(el('h3',{textContent:'Paylaşım bağlantısı hazır'}),el('p',{textContent:'Bağlantıya sahip olan herkes bu notu görüntüleyebilir (kopyalandı).'}),el('input',{value:f.webViewLink,readOnly:true,style:'width:100%',onfocus:e=>e.target.select()}),el('div',{className:'acts'},btn('Aç',()=>window.open(f.webViewLink)),btn('Kapat',closeKd)))});
 }catch(e){toast('Paylaşılamadı: '+e.message)}
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// --- ayarlar ---
function gSettings(){
 const g=G();
 kd(d=>{
  d.append(el('h3',{textContent:'☁ Google senkron ve paylaşım'}));
  d.append(el('p',{style:'font-size:12px;color:var(--mut)',textContent:'Notlarınız yalnızca sizin Drive’ınızdaki uygulamaya ayrılmış gizli klasörde saklanır. Client ID için OKU.txt dosyasındaki adımlara bakın.'}));
  const cid=el('input',{placeholder:'Client ID (…apps.googleusercontent.com)',value:g.cid||'',style:'width:100%'});
  const sec=el('input',{placeholder:'Client secret (yalnızca masaüstü istemcisi isterse)',value:g.secret||'',style:'width:100%;margin-top:6px'});
  const auto=el('input',{type:'checkbox',checked:g.auto!==false,onchange:e=>{g.auto=e.target.checked;save()}});
  const st=el('div',{id:'gstat',style:'margin:8px 0;font-size:13px',textContent:g.last?'Son eşitleme: '+new Date(g.last).toLocaleString('tr-TR'):(g.on?'Bağlı':'Bağlı değil')});
  d.append(cid,sec,el('label',{style:'display:block;margin:8px 0'},auto,' Otomatik eşitle (açılışta, değişiklikten sonra)'),st);
  d.append(el('div',{className:'acts'},
   btn('Bağlan / Yeniden bağlan',async()=>{g.cid=cid.value.trim();g.secret=sec.value.trim()||undefined;g.tok=null;g.refresh=null;save();try{st.textContent='Giriş bekleniyor…';await connect();st.textContent='✓ Bağlandı';}catch(e){st.textContent='⚠ '+e.message}}),
   btn('Şimdi eşitle',()=>{g.cid=cid.value.trim();g.secret=sec.value.trim()||undefined;save();syncNow(true)}),
   btn('Bağlantıyı kes',()=>{g.on=false;g.tok=null;g.refresh=null;save();st.textContent='Bağlantı kesildi'}),
   btn('Kapat',closeKd)));
 });
}
window.gSettings=gSettings;window.gSyncNow=()=>syncNow(true);window.gShare=shareCurrent;

{const o=MENUS['Sistem'];MENUS['Sistem']=()=>[...o(),null,['☁ Google senkron ayarları',gSettings],['🔄 Şimdi eşitle',()=>{if(!G().on){gSettings();return}syncNow(true)}],['🔗 Bu notu Drive’da paylaş',shareCurrent]]}

// --- otomatik ---
{const ow=write;write=function(){ow.apply(this,arguments);if(G().on&&G().auto!==false&&!busy&&Date.now()-endAt>3000)dirty=true}}
setInterval(()=>{if(dirty&&!busy&&navigator.onLine&&G().on&&G().auto!==false)syncNow(false)},60000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&G().on&&G().auto!==false&&navigator.onLine)syncNow(false)});
setTimeout(()=>{try{if(S&&G().on&&G().auto!==false&&navigator.onLine)syncNow(false)}catch(e){}},4000);
})();
