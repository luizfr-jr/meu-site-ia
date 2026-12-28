const CACHE_NAME = "ia-estudos-pwa-v3";

const APP_SHELL = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.webmanifest",
    "./Img/favicon.svg",
    "./Img/favicon.png",
    "./Img/apple-touch-icon.png",
    "./Img/icon-192.png",
    "./Img/icon-512.png",
    "./Img/icon-512-maskable.png"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches
            .open(CACHE_NAME)
            .then((cache) => cache.addAll(APP_SHELL))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter((key) => key !== CACHE_NAME)
                        .map((oldKey) => caches.delete(oldKey))
                )
            )
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (event) => {
    const { request } = event;
    if (request.method !== "GET") return;

    const url = new URL(request.url);
    const isSameOrigin = url.origin === self.location.origin;

    // Para navegação e arquivos principais (HTML/CSS/JS): Network-First com fallback em cache
    if (
        request.mode === "navigate" ||
        (isSameOrigin && /\.(html|css|js|webmanifest)$/i.test(url.pathname))
    ) {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    if (response && response.status === 200) {
                        const copy = response.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(() =>
                    caches.match(request).then((cached) => cached || caches.match("./index.html"))
                )
        );
        return;
    }

    // Para imagens locais (logos e ícones): Cache-First com atualização em segundo plano
    if (isSameOrigin && url.pathname.includes("/Img/")) {
        event.respondWith(
            caches.match(request).then((cached) => {
                const networkFetch = fetch(request)
                    .then((response) => {
                        if (response && response.status === 200) {
                            const copy = response.clone();
                            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                        }
                        return response;
                    })
                    .catch(() => cached);

                return cached || networkFetch;
            })
        );
    }
});
