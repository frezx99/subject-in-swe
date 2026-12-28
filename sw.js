/* offline copy: always ask the network first, fall back to the saved page */
var V='swe-v1', PAGES=['./','se3102/','se3104/','se4705/','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(V).then(function(c){return Promise.all(PAGES.map(function(p){return c.add(p).catch(function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('swe-')===0&&n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.indexOf(new URL(self.registration.scope).pathname)!==0||u.pathname.indexOf('/mth1182t/')>=0)return;
  e.respondWith(fetch(e.request).then(function(r){
    if(r.ok&&!u.search){var copy=r.clone();caches.open(V).then(function(c){c.put(e.request,copy)})}
    return r;
  }).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match(u.pathname.replace(/index\.html$/,''))}).then(function(r){return r||Response.error()})}));
});
