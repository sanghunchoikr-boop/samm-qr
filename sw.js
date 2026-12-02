// SAMM QR — 오프라인 캐시. 앱 수정 시 VER 숫자를 올릴 것.
const VER = 'samm-qr-v14';
const CDN = ['https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js', 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js'];
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => Promise.all([
    c.addAll(FILES),
    ...CDN.map(u => fetch(u, { mode: 'cors' }).then(r => r.ok && c.put(u, r)).catch(() => {}))
  ])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  // 고정 버전 라이브러리: 캐시 우선
  if (CDN.includes(req.url)) {
    e.respondWith(caches.match(req.url).then(r => r || fetch(req).then(n => { const cp = n.clone(); caches.open(VER).then(c => c.put(req.url, cp)); return n; })));
    return;
  }
  // 앱 파일: 네트워크 우선(최신 반영), 실패 시 캐시(오프라인)
  e.respondWith(fetch(req).then(r => {
    if (r.ok && new URL(req.url).origin === location.origin) { const cp = r.clone(); caches.open(VER).then(c => c.put(req, cp)); }
    return r;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
