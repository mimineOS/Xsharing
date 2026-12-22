/* Xsharing — service worker : version en ligne d'abord, copie hors connexion, menu « Partager » d'Android */
const C = 'xsharing-v1', SHARE = 'xsharing-share';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(['./', './manifest.webmanifest', './icons/icon-192.png'])).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  // Ne toucher qu'aux caches de Xsharing : modestOS peut être sur la même adresse github.io
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('xsharing-') && n !== C && n !== SHARE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
async function receive(req) {
  const f = await req.formData(), c = await caches.open(SHARE);
  for (const k of await c.keys()) await c.delete(k);
  const files = f.getAll('files').filter(x => x && x.size !== undefined), meta = [];
  for (let i = 0; i < files.length; i++) {
    await c.put('./shared/' + i, new Response(files[i]));
    meta.push({ name: files[i].name, type: files[i].type });
  }
  const text = [f.get('title'), f.get('text'), f.get('url')].filter(Boolean).join('\n');
  await c.put('./shared/meta', new Response(JSON.stringify({ meta, text })));
  return Response.redirect('./?partage=1', 303);
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (r.method === 'POST' && u.pathname.endsWith('/partager')) return e.respondWith(receive(r));
  if (r.method !== 'GET') return;
  const key = r.mode === 'navigate' ? './' : r;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const x = res.clone(); e.waitUntil(caches.open(C).then(c => c.put(key, x))); }
    return res;
  }).catch(async () => (await (await caches.open(C)).match(key)) || Response.error()));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l[0] ? l[0].focus() : self.clients.openWindow('./')));
});
