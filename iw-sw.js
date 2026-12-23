/* 아이온 월드 공부 알림용. index.html과 같은 곳에 올려 주세요. 앱 화면이나 데이터를 저장하지 않습니다. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    return l.length ? l[0].focus() : self.clients.openWindow('./');
  }));
});
