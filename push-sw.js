// Added to the generated service worker (vite.config.ts → workbox.importScripts).
// The push carries no data: it only means «ask him now».
self.addEventListener('push', (event) => {
  event.waitUntil(self.registration.showNotification('صرفت حاجة يسطا؟', {
    body: 'دوس هنا وقول اللي صرفته 🎤، ولو زي ما احنا اسحبه وخلاص.',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: 'flusy-nudge',
    lang: 'ar',
    dir: 'rtl',
    actions: [{ action: 'yes', title: 'أيوه صرفت' }, { action: 'no', title: 'لا، زي ما احنا' }],
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  if (event.action === 'no') return;
  const url = new URL('./?voice=1', self.registration.scope).href;
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const open = all.find((c) => c.url.startsWith(self.registration.scope));
    if (open) { await open.focus(); open.postMessage({ type: 'flusy-voice' }); return; }
    await self.clients.openWindow(url);
  })());
});
