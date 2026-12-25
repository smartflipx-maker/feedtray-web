// FeedTray alert helper. It shows what the server says arrived (for example "Wife sent you a link").
// It keeps no copy of the app, so updates still arrive the normal way.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  const icon = new URL('icon-192.png', self.registration.scope).href;
  let body = 'New link in FeedTray';
  try {
    const data = e.data && e.data.json();
    if (data && typeof data.body === 'string') body = data.body;
  } catch (err) {}
  e.waitUntil(self.registration.showNotification('FeedTray', { body, icon, badge: icon, tag: 'feedtray-new', renotify: true }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) if ('focus' in c) return c.focus();
      return self.clients.openWindow(self.registration.scope);
    }),
  );
});
