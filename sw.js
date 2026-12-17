const CACHE_NAME = 'photomemory-v2';
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./data/index.js"
];
const ALL_OFFLINE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./data/index.js",
  "./data/night.js",
  "./data/lec01.js",
  "./data/lec02.js",
  "./data/lec03.js",
  "./data/lec04.js",
  "./data/lec05.js",
  "./data/lec06.js",
  "./data/lec07.js",
  "./data/lec08.js",
  "./data/lec09.js",
  "./data/lec10.js",
  "./data/lec11.js",
  "./data/lec12.js",
  "./data/lec13.js",
  "./data/lec14.js",
  "./data/lec15.js",
  "./data/lec16.js",
  "./data/lec17.js",
  "./data/lec18.js",
  "./data/lec19.js",
  "./data/lec20.js",
  "./data/lec21.js",
  "./data/lec22.js",
  "./data/lec23.js",
  "./data/lec24.js",
  "./data/lec25.js",
  "./data/lec26.js",
  "./assets/imgs/lec01_p02_i1.jpg",
  "./assets/imgs/lec01_p03_i1.jpg",
  "./assets/imgs/lec01_p07_i1.jpg",
  "./assets/imgs/lec01_p09_i1.jpg",
  "./assets/imgs/lec01_p11_i1.jpg",
  "./assets/imgs/lec01_p15_i1.jpg",
  "./assets/imgs/lec02_p02_i1.jpg",
  "./assets/imgs/lec02_p08_i1.jpg",
  "./assets/imgs/lec03_p06_i1.jpg",
  "./assets/imgs/lec03_p16_i1.jpg",
  "./assets/imgs/lec03_p19_i1.jpg",
  "./assets/imgs/lec03_p20_i1.jpg",
  "./assets/imgs/lec03_p23_i1.jpg",
  "./assets/imgs/lec03_p27_i1.jpg",
  "./assets/imgs/lec04_p13_i1.jpg",
  "./assets/imgs/lec04_p14_i1.jpg",
  "./assets/imgs/lec04_p17_i1.jpg",
  "./assets/imgs/lec04_p19_i1.jpg",
  "./assets/imgs/lec04_p21_i1.jpg",
  "./assets/imgs/lec04_p29_i1.jpg",
  "./assets/imgs/lec05_p12_i1.jpg",
  "./assets/imgs/lec05_p26_i1.jpg",
  "./assets/imgs/lec07_p05_i1.jpg",
  "./assets/imgs/lec07_p09_i1.jpg",
  "./assets/imgs/lec07_p13_i1.jpg",
  "./assets/imgs/lec07_p15_i1.jpg",
  "./assets/imgs/lec08_p08_i1.jpg",
  "./assets/imgs/lec08_p12_i1.jpg",
  "./assets/imgs/lec08_p13_i1.jpg",
  "./assets/imgs/lec08_p14_i1.jpg",
  "./assets/imgs/lec08_p21_i1.jpg",
  "./assets/imgs/lec08_p22_i1.jpg",
  "./assets/imgs/lec09_p02_i1.jpg",
  "./assets/imgs/lec09_p04_i1.jpg",
  "./assets/imgs/lec09_p07_i1.jpg",
  "./assets/imgs/lec09_p09_i1.jpg",
  "./assets/imgs/lec09_p11_i1.jpg",
  "./assets/imgs/lec09_p13_i1.jpg",
  "./assets/imgs/lec10_p03_i1.jpg",
  "./assets/imgs/lec10_p04_i1.jpg",
  "./assets/imgs/lec10_p24_i1.jpg",
  "./assets/imgs/lec10_p33_i1.jpg",
  "./assets/imgs/lec11_p03_i1.jpg",
  "./assets/imgs/lec11_p06_i1.jpg",
  "./assets/imgs/lec11_p16_i1.jpg",
  "./assets/imgs/lec11_p21_i1.jpg",
  "./assets/imgs/lec11_p22_i1.jpg",
  "./assets/imgs/lec11_p41_i1.jpg",
  "./assets/imgs/lec12_p02_i1.jpg",
  "./assets/imgs/lec12_p03_i1.jpg",
  "./assets/imgs/lec12_p08_i1.jpg",
  "./assets/imgs/lec12_p12_i1.jpg",
  "./assets/imgs/lec12_p13_i1.jpg",
  "./assets/imgs/lec12_p23_i1.jpg",
  "./assets/imgs/lec13_p03_i1.jpg",
  "./assets/imgs/lec13_p07_i1.jpg",
  "./assets/imgs/lec13_p09_i1.jpg",
  "./assets/imgs/lec13_p16_i1.jpg",
  "./assets/imgs/lec13_p17_i1.jpg",
  "./assets/imgs/lec14_p03_i1.jpg",
  "./assets/imgs/lec14_p07_i1.jpg",
  "./assets/imgs/lec14_p08_i1.jpg",
  "./assets/imgs/lec14_p15_i1.jpg",
  "./assets/imgs/lec14_p16_i1.jpg",
  "./assets/imgs/lec14_p27_i1.jpg",
  "./assets/imgs/lec15_p03_i1.jpg",
  "./assets/imgs/lec15_p17_i1.jpg",
  "./assets/imgs/lec15_p18_i1.jpg",
  "./assets/imgs/lec15_p24_i1.jpg",
  "./assets/imgs/lec15_p29_i1.jpg",
  "./assets/imgs/lec15_p30_i1.jpg",
  "./assets/imgs/lec16_p03_i1.jpg",
  "./assets/imgs/lec16_p11_i1.jpg",
  "./assets/imgs/lec16_p12_i1.jpg",
  "./assets/imgs/lec16_p14_i1.jpg",
  "./assets/imgs/lec16_p15_i1.jpg",
  "./assets/imgs/lec16_p21_i1.jpg",
  "./assets/imgs/lec17_p13_i1.jpg",
  "./assets/imgs/lec17_p14_i1.jpg",
  "./assets/imgs/lec17_p18_i1.jpg",
  "./assets/imgs/lec17_p20_i1.jpg",
  "./assets/imgs/lec17_p21_i1.jpg",
  "./assets/imgs/lec17_p24_i1.jpg",
  "./assets/imgs/lec19_p10_i1.jpg",
  "./assets/imgs/lec19_p11_i1.jpg",
  "./assets/imgs/lec19_p16_i1.jpg",
  "./assets/imgs/lec19_p17_i1.jpg",
  "./assets/imgs/lec19_p20_i1.jpg",
  "./assets/imgs/lec19_p24_i1.jpg",
  "./assets/imgs/lec20_p02_i1.jpg",
  "./assets/imgs/lec20_p03_i1.jpg",
  "./assets/imgs/lec20_p05_i1.jpg",
  "./assets/imgs/lec20_p12_i1.jpg",
  "./assets/imgs/lec20_p14_i1.jpg",
  "./assets/imgs/lec20_p15_i1.jpg",
  "./assets/imgs/lec21_p03_i1.jpg",
  "./assets/imgs/lec21_p07_i1.jpg",
  "./assets/imgs/lec21_p09_i1.jpg",
  "./assets/imgs/lec21_p13_i1.jpg",
  "./assets/imgs/lec22_p02_i1.jpg",
  "./assets/imgs/lec22_p06_i1.jpg",
  "./assets/imgs/lec22_p11_i1.jpg",
  "./assets/imgs/lec22_p12_i1.jpg",
  "./assets/imgs/lec23_p03_i1.jpg",
  "./assets/imgs/lec23_p07_i1.jpg",
  "./assets/imgs/lec23_p17_i1.jpg",
  "./assets/imgs/lec23_p20_i1.jpg",
  "./assets/imgs/lec23_p22_i1.jpg",
  "./assets/imgs/lec23_p25_i1.jpg",
  "./assets/imgs/lec24_p07_i1.jpg",
  "./assets/imgs/lec24_p16_i1.jpg",
  "./assets/imgs/lec24_p21_i1.jpg",
  "./assets/imgs/lec24_p22_i1.jpg",
  "./assets/imgs/lec24_p24_i1.jpg",
  "./assets/imgs/lec24_p30_i1.jpg",
  "./assets/imgs/lec25_p04_i1.jpg",
  "./assets/imgs/lec25_p10_i1.jpg",
  "./assets/imgs/lec25_p11_i1.jpg",
  "./assets/imgs/lec25_p12_i1.jpg",
  "./assets/imgs/lec25_p13_i1.jpg",
  "./assets/imgs/lec25_p20_i1.jpg",
  "./assets/imgs/lec26_p03_i1.jpg",
  "./assets/imgs/lec26_p11_i1.jpg",
  "./assets/imgs/lec26_p13_i1.jpg",
  "./assets/imgs/lec26_p15_i1.jpg",
  "./assets/imgs/lec26_p18_i1.jpg",
  "./assets/imgs/lec26_p23_i1.jpg"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(SHELL_ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).then((resp) => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
        }
        return resp;
      });
    })
  );
});

self.addEventListener('message', async (e) => {
  if (!e.data || e.data.type !== 'CACHE_ALL') return;
  const cache = await caches.open(CACHE_NAME);
  const total = ALL_OFFLINE_ASSETS.length;
  let done = 0;
  for (const url of ALL_OFFLINE_ASSETS) {
    try {
      const match = await cache.match(url);
      if (!match) {
        await cache.add(url);
      }
    } catch (_) {}
    done++;
    if (done % 8 === 0 || done === total) {
      const clients = await self.clients.matchAll();
      clients.forEach((cl) => cl.postMessage({ type: 'CACHE_PROGRESS', done, total }));
    }
  }
  const clients = await self.clients.matchAll();
  clients.forEach((cl) => cl.postMessage({ type: 'CACHE_DONE', total }));
});
