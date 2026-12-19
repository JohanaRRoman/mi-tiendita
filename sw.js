// Service worker mínimo: permite instalar la app. No guarda nada en caché,
// así siempre abre la versión más reciente y los datos vienen de Firebase.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
