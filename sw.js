const CACHE_NAME = "ssfc-pengda-sorong-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Siap untuk Tahap 2: Push Notification (semua event kecuali log riwayat)
self.addEventListener("push", (event) => {
  if (!event.data) return;
  let data = {};
  try {
    data = event.data.json();
  } catch (e) {
    data = { title: "SSFC Pengda Sorong Management", body: event.data.text() };
  }

  // Pengaman tambahan: abaikan jika tipe notifikasi adalah log_riwayat
  if (data.type === "log_riwayat") return;

  const title = data.title || "SSFC Pengda Sorong Management";
  const options = {
    body: data.body || "Ada pembaruan baru di aplikasi.",
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    data: { url: data.url || "./" }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "./";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes(targetUrl) && "focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
