// Kalemlik servis işçisi: uygulama dosyalarını önbelleğe alır, çevrimdışı açılır
const V='kalemlik-1.11.3';
const FILES=["./ajanda.js", "./ana.js", "./ek.js", "./icon-192.png", "./icon-512.png", "./ikon-paket.js", "./ikon.js", "./index.html", "./kart-ikon.js", "./kart.js", "./look.js", "./m2a.js", "./m2b.js", "./m2c.js", "./m2d.js", "./m2e.js", "./manifest.webmanifest", "./proje.js", "./v110a.js", "./v110b.js", "./v110c.js", "./v110d.js", "./v111.js", "./v17a.js", "./v17b.js", "./v17c.js", "./v17d.js", "./v17e.js", "./v17f.js", "./v17g.js", "./v19a.js", "./v19b.js", "./v19c.js", "./yazi.js", "./yeni.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>0)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin)return; // harita karoları, Google, kur verileri doğrudan ağdan
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>{
  const net=fetch(r).then(x=>{if(x&&x.ok){const c=x.clone();caches.open(V).then(ch=>ch.put(r,c))}return x}).catch(()=>h);
  return h||net}))});
