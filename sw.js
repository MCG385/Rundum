const version = "c9f394ad38e9081981f4";
const shell = [["app-180.png","sha256-Qsat6LhCBjdj2DE8Djk1MDFUcw/Q2iw6sVXmARrgEUw="],["app-192.png","sha256-O0m4q76Sw2S6iIJpRgWv3YjWJF7VkEDYmhgWbPjqWmc="],["app-512.png","sha256-ceeeloPgqZx+POfaBLva0BRX0yYWmPzrnwZqmRlyFQ4="],["app-maskable.png","sha256-SVFKzXA8UQYv3TAGJ/5+3Kl4VMyDO5v6ku/xzmtnmkk="],["app.webmanifest","sha256-VLMmGGq4C4QUopX3gGjrXOxu5lwN7qleeokvXR6kNPE="],["assets/index-B3tt2_Gu.js","sha256-SdJcEmgdvpHFCKVUixiT+UEYSObp/QvmCsxRrwGVdOw="],["assets/index-CBh5KUen.css","sha256-hw6sxG9gbNrYXAZom+UavCdFvXeqVSWdR4qYgHkSNHQ="],["assets/outfit-latin-wght-normal-Bc-8i84L.woff2","sha256-bBjVef2Hw3dr4Gi3YsvIP946y1Q9Seq9Ot6ELrmH6Ic="],["assets/unbounded-latin-wght-normal-D5afBTBx.woff2","sha256-Ivm5KKo5KKiWNAQitU1pD7tYdcMOrkwQbwKcYfIon9Y="],["gameplay/agents.webp","sha256-c2ZOwhLspVzR31Njxbbu9XgG93wNxLhskQ6+X2/Y8Z4="],["gameplay/bluff.webp","sha256-aMzFJAxdcYye6O4yjFuOks7vIi+5iP/mcqUbda8xNjA="],["gameplay/captions.webp","sha256-OMOnWMDkeC1KInoL/K7PIjW85fSCCmSPq1BaOezGZRo="],["gameplay/cards.webp","sha256-UE53AJ2KT9hEiWOt5BVk25vNjjlzZEuByoXeAAj8FEw="],["gameplay/dice.webp","sha256-8BMurmSzB30WLWfD5o1ojZYZLqfoxYT1uIveZEU8bWI="],["gameplay/draw.webp","sha256-m6m5A1g5KhzZSO2+lXnfwGH4iPPQEl8hce4iLjAswfE="],["gameplay/dueldraw.webp","sha256-CTCU8HzC0H2NGArUhZc9BXmDQUtyGlkDPvYE1SHQT9k="],["gameplay/duell.webp","sha256-M/xKdBIYUNk0DQoB/ebLU2kbYtp9306PIFbXo1Cnv7s="],["gameplay/fleet.webp","sha256-sXisvKLQJp6Bj+AuaYDLL7M3OP53yhHNM9HU9W3qLNg="],["gameplay/identity.webp","sha256-yXVzwMSODXF2metFLwvN3ASzaVzykEQDYnd2pH/avQg="],["gameplay/memes.webp","sha256-qDaagQuetEwTSXZFRFZUZP5+8rKweA0h+L7zgHBJ6AI="],["gameplay/poker.webp","sha256-lnk5bGH6ylmBLBTrfx0Z+auAJ9QQ/eRdu4ZcM9QODAk="],["gameplay/quiz.webp","sha256-S6nE5RDLa+1EenS1TjBs59NmT5Ye4mVLelX5/sU7HFA="],["gameplay/relay.webp","sha256-CUlfg7xBQqkojSq7CbYmX/DG0BVf1dXHeosHOIvSH0w="],["gameplay/stadtland.webp","sha256-0+ZOMvWFanB/TOtd9+bq2qwmU7GIrYTgMe7lH4cWX0M="],["gameplay/undercover.webp","sha256-iVpXztsiSessNeFpDFxcR9BYWTTc7adVq8qPgnfT0/0="],["gameplay/welt.webp","sha256-DhB191t2XlE7Rma4DM4VQZEBd6GaJS26YuwWmNmfO40="],["gameplay/whowould.webp","sha256-2BCAg+cUdPoV7MPNX2wtcQFoE/Hf59NH5eK7eZw18nc="],["./","sha256-fX6k5m3ziGEJjlbAQPxhXg/9sPm0gXUEvS4RIQPH6lA="],["mark.svg","sha256-1oonC9v9nP+IGK1gk3Sb/AuzD+vdrE+Sl9SEgZyipsc="]];
// The build supplies version and shell. Keep each Pages project on the
// same origin isolated. A waiting worker must never take over a live room.
const root = self.registration.scope;
const prefix = "rundum-app:" + root + ":";
const cacheName = prefix + version;
const assets = new Set(shell.map(([path]) => new URL(path, root).href));

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      try {
        await cache.addAll(
          shell.map(
            ([path, integrity]) =>
              new Request(new URL(path, root), {
                integrity,
                cache: "reload",
                credentials: "omit",
                referrerPolicy: "no-referrer",
              }),
          ),
        );
      } catch (error) {
        await caches.delete(cacheName);
        throw error;
      }
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // Activation naturally waits for all clients of the previous release.
      for (const name of await caches.keys()) {
        if (name.startsWith(prefix) && name !== cacheName)
          await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("range")) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(root)) return;
  let key = url.href;
  if (request.mode === "navigate") {
    const path = url.pathname.slice(new URL(root).pathname.length);
    if (
      path !== "" &&
      path !== "index.html" &&
      !/^raum\/[a-zA-Z0-9]+\/?$/.test(path)
    )
      return;
    // Look up only the plain home page, never an invitation or a room URL.
    key = root;
  } else if (!assets.has(key) || key === root) return;
  event.respondWith(
    (async () => {
      try {
        const cached = await caches.match(key, { cacheName });
        if (cached) return cached;
      } catch {
        /* Storage may have been cleared. */
      }
      return fetch(request);
    })(),
  );
});
