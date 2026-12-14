// Service worker : toujours la dernière version en ligne, le cache ne sert que hors ligne.
// Les requêtes contournent le cache HTTP et le cache du CDN de GitHub Pages (≈10 min)
// grâce à un paramètre unique, sinon les mises à jour mettraient plusieurs minutes à arriver.
const CACHE = "suivi-muscu-v10";
const FILES = ["./", "index.html", "config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "themes/raph.css", "themes/raphael.js", "themes/cyber.css", "themes/tsuna.css", "themes/johnny.js", "themes/tsuna.js", "themes/f1.css", "themes/f1.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const fresh = req => { const u = new URL(req.url); u.searchParams.set("_", Date.now()); return fetch(u.toString(), { cache: "no-store", credentials: "same-origin" }); };
const timeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // Supabase, polices… : pas de cache
  // Vérification de mise à jour (index.html?v=…) : réseau uniquement. Jamais de copie du cache,
  // sinon une vieille copie renvoyée quand le réseau est lent passe pour une « nouvelle version ».
  if (url.searchParams.has("v") && /index\.html$/.test(url.pathname)) { e.respondWith(fresh(e.request)); return; }
  // Images des thèmes : elles ne changent pas (nouveau nom si on les refait) → cache d'abord
  if (/\/themes\/.+\.(webp|png|jpg)$/.test(url.pathname)) { e.respondWith(caches.match(url.origin + url.pathname).then(r => r || fetch(e.request).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(url.origin + url.pathname, copy)); } return res; }))); return; }
  // Une seule entrée de cache par fichier, sans le paramètre de version
  const key = e.request.mode === "navigate" ? "index.html" : url.origin + url.pathname;
  e.respondWith(
    timeout(fresh(e.request), 6000)
      .then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return r; })
      .catch(() => caches.match(key, { ignoreSearch: true }).then(r => r || caches.match("index.html")))
  );
});
self.addEventListener("message", e => { if (e.data === "skipWaiting") self.skipWaiting(); });
