// Tatas Lustre web app: shows a reminder our server sends, even when the app is closed (2 Jan 2027).
// It does nothing else: it never saves or changes pages, so the app is always the newest one.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let note = {};
  try {
    note = e.data ? e.data.json() : {};
  } catch {
    // no words came with it: use the gentle ones below
  }
  e.waitUntil(
    self.registration.showNotification(note.title || 'Time for a little hair love', {
      body: note.body || 'Your routine is ready when you are.',
      icon: '/icons/icon-192.png',
      tag: note.tag || 'routine', // a new one replaces yesterday's, so they never pile up
      renotify: true,
    }),
  );
});

// tap it: go to the app if it's open, or open it
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((open) => (open.length ? open[0].focus() : self.clients.openWindow('/'))),
  );
});
