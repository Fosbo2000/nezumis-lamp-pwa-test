'use strict';
const VERSION='2', PREFIX='lamp-storage-lab-', CACHE=PREFIX+VERSION;
const BASE=new URL('./',self.location.href), FILES=['./','index.html','style.css?v='+VERSION,'model.js?v='+VERSION,'app.js?v='+VERSION,'manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES.map(path=>new Request(new URL(path,BASE),{cache:'reload'})));})()));
self.addEventListener('message',e=>{if(e.data==='activate-approved-update')self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match(new URL('index.html',BASE))).then(r=>r||fetch(e.request)));return;}e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)));});
