// 앱으로 설치되게 하려고 둔 일꾼 파일. 아무것도 저장하지 않고 그대로 통과시킴.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
