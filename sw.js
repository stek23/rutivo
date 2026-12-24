// Service worker minimal : permet d'installer l'appli sur le telephone.
const CACHE = "rutivo-v79";
const FICHIERS = ["./", "./index.html", "./manifest.json", "./i18n.js?v=46", "./icon-192.png", "./icon-512.png"];
const ESPERA_RED = 6000;   // si le reseau ne repond pas en 6 s, on sert la copie en cache (jamais de chargement infini)

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((cles) => Promise.all(cles.filter((k) => k !== CACHE && k !== "rutivo-play").map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

// Reseau d'abord (missions toujours a jour), cache si hors ligne ou si le reseau est trop lent.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  const reseau = fetch(e.request).then((r) => {
    if (r.ok) { const copie = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copie)); }
    return r;
  });
  const lento = new Promise((res) => setTimeout(() => res(caches.match(e.request).then((c) => c || reseau)), ESPERA_RED));
  e.respondWith(
    Promise.race([reseau.catch(() => caches.match(e.request).then((c) => c || Promise.reject(new Error("sin red")))), lento])
  );
});

// Notification envoyee par le bot (meme appli fermee)
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((liste) => {
      // Si l'appli est ouverte a l'ecran, elle avertit deja elle-meme
      if (liste.some((c) => c.visibilityState === "visible")) return;
      // mission dans une ville choisie : titre ⭐ et vibration longue, differente des autres (un son personnalise
      // n'est pas possible quand l'appli est fermee : le telephone joue toujours son son de notification)
      return self.registration.showNotification((d.ciudad ? "⭐ ¡EN TU CIUDAD! " : "") + (d.title || "Rutivo"), {
        body: d.body || "", icon: "icon-192.png", badge: "icon-192.png",
        tag: d.tag, renotify: !!d.tag, data: { vista: d.vista || "misiones" },
        requireInteraction: true,
        vibrate: d.ciudad ? [600, 150, 600, 150, 600, 150, 600] : [200, 100, 200],
      });
    })
  );
});

// Clic sur une notification : ouvre l'appli sur le bon onglet
// L'appli Google Play a-t-elle servi depuis 30 jours sur ce telephone ? (marque ecrite par index.html)
const usoPlay = () => caches.open("rutivo-play").then((c) => c.match("./uso-play")).then((r) => r ? r.text() : 0)
  .then((t) => Date.now() - t < 30 * 86400000).catch(() => false);
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const vista = (e.notification.data && e.notification.data.vista) || "misiones";
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((liste) => {
      for (const c of liste) {
        if ("focus" in c) { c.postMessage({ vista }); return c.focus(); }
      }
      return usoPlay().then((play) => self.clients.openWindow("./?v=" + vista + (play ? "&app=play" : "")));
    })
  );
});
