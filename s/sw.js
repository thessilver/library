// 겉 페이지와 아이콘만 저장해 바로 띄우고, 새 파일은 뒤에서 받아 다음에 열 때 쓴다.
var NAME = 'sjlib-1', FILES = ['./', 'manifest.json', '../icon.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(function (c) { return c.addAll(FILES); })); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(function (c) {
    return c.match(e.request, {ignoreSearch: true}).then(function (hit) {
      var net = fetch(e.request.url, {cache: 'no-cache'}).then(function (r) { if (r.ok) c.put(e.request, r.clone()); return r; });
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return net;
    });
  }));
});
