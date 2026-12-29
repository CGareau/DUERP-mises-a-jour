// Service worker de « Visite terrain » (généré à la compilation)
const CACHE = "duerp-visite-7b486b57b878";
const FICHIERS = ["./index.html","./visite.html","./manifest.webmanifest","./favicon.svg","./icone-192.png","./icone-512.png","./assets/visite-vNojDOdL.js","./assets/core-CwBWH9_g.js","./assets/event-CH19AtH4.js","./assets/visitePreparation-B_KyouOu.js","./assets/ancien-c-C8YxjYY3.svg","./assets/ancien-e-Cg_KGR2u.svg","./assets/ancien-f-5JvMHp9O.svg","./assets/ancien-f-plus-B2Dkvzez.svg","./assets/ancien-t-B_5n3JkF.svg","./assets/ancien-t-plus-BNhjsdTC.svg","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/sgh01-xaGyqH4u.svg","./assets/sgh05-DPmJRv2P.svg","./assets/sgh06-6_3lAI5e.svg","./assets/sgh08-DKtVLf_O.svg","./assets/visite-tpXu9JqS.css","./ia/semantique-fr.bin","./ia/vecteurs-referentiel.json"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((cles) => Promise.all(cles.filter((k) => k.startsWith("duerp-visite-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const adresse = new URL(e.request.url);
  // application servie par un serveur DUERP (à /visite/) : son API n'est ni mise en cache ni remplacée par la page hors ligne
  if (e.request.method !== "GET" || adresse.origin !== location.origin || adresse.pathname.startsWith("/api/")) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true, ignoreVary: true }).then((r) => r || fetch(e.request).catch(() => caches.match("./visite.html"))));
});
