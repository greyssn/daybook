// Daybook service worker: caches the app shell for offline use.
// It never reads or writes localStorage (where all planner data lives),
// so installing or updating this worker can never touch saved data.
//
// Bump CACHE_VERSION whenever app-shell files change. Old caches are
// deleted on activate, so nothing stale lingers after an update.
var CACHE_VERSION = 'v12';
var CACHE_NAME = 'daybook-shell-' + CACHE_VERSION;

var APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', function(event){
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache){
      return cache.addAll(APP_SHELL);
    }).then(function(){
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys().then(function(names){
      return Promise.all(
        names.filter(function(name){ return name !== CACHE_NAME; })
             .map(function(name){ return caches.delete(name); })
      );
    }).then(function(){
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function(event){
  var req = event.request;
  if(req.method !== 'GET') return;

  var url = new URL(req.url);
  var sameOrigin = url.origin === self.location.origin;

  if(sameOrigin && (req.mode === 'navigate' || req.destination === 'document')){
    // Network-first for the app's own HTML: always pick up a new version when
    // online; fall back to the cached shell when offline.
    event.respondWith(
      fetch(req).then(function(res){
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function(cache){ cache.put('./index.html', copy); });
        return res;
      }).catch(function(){
        return caches.match('./index.html');
      })
    );
    return;
  }

  if(sameOrigin){
    // Cache-first for the app's own static files (icons, manifest).
    event.respondWith(
      caches.match(req).then(function(cached){
        if(cached) return cached;
        return fetch(req).then(function(res){
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function(cache){ cache.put(req, copy); });
          return res;
        });
      })
    );
    return;
  }

  // Cross-origin (Google Fonts, etc.): stale-while-revalidate, best-effort.
  event.respondWith(
    caches.match(req).then(function(cached){
      var fetchPromise = fetch(req).then(function(res){
        caches.open(CACHE_NAME).then(function(cache){ cache.put(req, res.clone()); });
        return res;
      }).catch(function(){ return cached; });
      return cached || fetchPromise;
    })
  );
});
