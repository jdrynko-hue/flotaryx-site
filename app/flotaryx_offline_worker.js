const scope = new URL(self.registration.scope);
const version = new URL(self.location.href).searchParams.get('build');
const cachePrefix = 'flotaryx-inspection-shell:' + scope.pathname + ':';
const cacheName = cachePrefix + version;
const languages = new Set(['en', 'pl', 'de', 'sk', 'cs', 'hu', 'ro', 'es', 'fr', 'it', 'uk', 'pt']);

function fleetNavigation(url) {
  const cleanEntry = url.pathname === scope.pathname || url.pathname === scope.pathname + 'index.html';
  if (!cleanEntry) return false;
  const params = url.searchParams;
  if (params.getAll('portal').length > 1 || params.getAll('lang').length > 1) return false;
  for (const [name, value] of params) {
    if (name === 'portal' && value === 'fleet') continue;
    if (name === 'lang' && languages.has(value)) continue;
    return false;
  }
  return true;
}

function assetUrl(relative) {
  const url = new URL(relative, scope);
  if (url.origin !== scope.origin || url.search || url.hash ||
      !url.pathname.startsWith(scope.pathname)) return null;
  const path = url.pathname.slice(scope.pathname.length);
  return /^(?:index\.html|flutter(?:_bootstrap)?\.js|main\.dart\.js(?:_\d+\.part\.js)?|manifest\.json|favicon\.png|(?:assets|canvaskit|icons)\/[\w.%@/-]+)$/.test(path)
    ? url : null;
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    if (!/^[a-f0-9]{40}$/.test(version ?? '')) throw Error('Invalid offline shell version');
    const manifest = await fetch(new URL('offline-inspection-manifest.json', scope), {cache: 'no-store'});
    if (!manifest.ok) throw Error('Offline shell manifest unavailable');
    const packageInfo = await manifest.json();
    if (packageInfo.build !== version || !Array.isArray(packageInfo.files) ||
        !packageInfo.files.some((item) => item.path === 'index.html') ||
        !packageInfo.files.some((item) => item.path === 'main.dart.js')) {
      throw Error('Incomplete offline shell manifest');
    }
    const cache = await caches.open(cacheName);
    try {
      for (const item of packageInfo.files) {
        const url = assetUrl(item.path);
        if (!url || !/^sha256-[A-Za-z0-9+/]{43}=$/.test(item.integrity)) {
          throw Error('Invalid offline shell asset');
        }
        const response = await fetch(url, {
          cache: 'reload', redirect: 'error', integrity: item.integrity,
        });
        if (!response.ok) throw Error('Offline shell asset unavailable');
        await cache.put(url, response);
      }
    } catch (error) {
      await caches.delete(cacheName);
      throw error;
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(cachePrefix) && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('authorization')) return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;

  let fallback;
  if (request.mode === 'navigate') {
    if (!fleetNavigation(url)) return;
    fallback = new URL('index.html', scope);
  } else {
    fallback = assetUrl(url.href);
    if (!fallback) return;
  }
  event.respondWith((async () => {
    try {
      return await fetch(request);
    } catch (error) {
      const cached = await caches.match(fallback, {cacheName});
      if (cached) return cached;
      throw error;
    }
  })());
});
