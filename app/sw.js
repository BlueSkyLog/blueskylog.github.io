// © 2026 LP (Blue SkyLog). Με επιφύλαξη παντός δικαιώματος (All Rights Reserved).
// Ειδοποιήσεις του Blue SkyLog, και άνοιγμα χωρίς internet μόνο για όποιον το έχει ζητήσει (τότε υπάρχει η αποθήκη bsl-off).
// Με internet η σελίδα έρχεται πάντα από το δίκτυο. Μόνο αν δεν απαντήσει, έρχεται το αντίγραφο της συσκευής.
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const page = e.request.mode === 'navigate' && /^\/app\/(index\.html)?$/.test(u.pathname), key = page ? '/app/' : /^\/app\/(manifest\.webmanifest|icon-192\.png|favicon-32\.png)$/.test(u.pathname) ? u.pathname : '';
  if (!key) return;
  e.respondWith((async () => {
    const c = await caches.has('bsl-off') ? await caches.open('bsl-off') : null, old = c && await c.match(key); if (!old) return fetch(e.request);
    const net = fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.has('bsl-off').then(h => h && c.put(key, k)).catch(() => { })); } return r; });
    return Promise.race([net.catch(() => old), new Promise(r => setTimeout(r, 4000, old))]);
  })());
});
const BADGE = 'data:image/png;base64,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';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let m = {}; try { m = e.data.json() || {}; } catch (x) { }
  e.waitUntil(self.registration.showNotification(String(m.t || 'Blue SkyLog').slice(0, 60), {
    body: String(m.b || '').slice(0, 200), icon: 'icon-192.png', badge: BADGE, data: { g: /^(cat|events|rem)$/.test(m.g) ? m.g : '' } }));
});
// Πάτημα: αν το Blue SkyLog είναι ήδη ανοιχτό έρχεται μπροστά, αλλιώς ανοίγει στο σωστό σημείο
self.addEventListener('notificationclick', e => {
  e.notification.close(); const g = (e.notification.data || {}).g || '';
  e.waitUntil((async () => {
    const L = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter(c => new URL(c.url).pathname.startsWith('/app/'));
    const c = L.find(x => x.visibilityState === 'visible') || L[0];
    if (c) { if (g) c.postMessage({ bsl: 'go', g }); try { await c.focus(); return; } catch (x) { } }
    await self.clients.openWindow('/app/' + (g ? '?go=' + g : ''));
  })());
});
