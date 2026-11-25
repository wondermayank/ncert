// Offline cache. Change V when you change the data files.
const V = "ncert-v2", SHELL = ["/", "/study.js", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  const data = u.pathname.startsWith("/data/");
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(r, { ignoreSearch: true });
    if (data && hit) return hit;
    try {
      const res = await fetch(r);
      if (res.status === 200 && !res.redirected) c.put(r, res.clone());
      return res;
    } catch {
      return hit || (r.mode === "navigate" ? c.match("/") : Response.error());
    }
  }));
});
