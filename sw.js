// Only here so mobile browsers can show notifications (they refuse `new Notification()` in a page).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

// Clicking the notification (or its "Stop alarm" button) stops the alarm and brings the page forward.
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    wins.forEach((c) => c.postMessage('stop-alarm'));
    if (wins.length) return wins[0].focus();
    return self.clients.openWindow('./');
  })());
});
