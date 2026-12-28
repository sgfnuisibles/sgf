const CACHE='crm-v1';
const LIBS=[
 "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js",
 "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
 "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
 "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"
];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['crm.html',...LIBS])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('crm-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(u.pathname.endsWith('/crm.html')){e.respondWith((async()=>{const c=await caches.open(CACHE),old=await c.match('crm.html');
   const net=fetch(q,{cache:'no-store'}).then(r=>{if(r.ok)c.put('crm.html',r.clone());return r.ok||!old?r:old});
   if(!old)return net;
   return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old.clone()),3000))])})());return}
 if(LIBS.includes(q.url)||u.hostname.startsWith('fonts.'))e.respondWith(caches.open(CACHE).then(async c=>await c.match(q.url)||fetch(q).then(r=>{c.put(q.url,r.clone());return r})))});
