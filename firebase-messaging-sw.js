
importScripts("https://www.gstatic.com/firebasejs/13.5.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.5.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDR7TDzfzwz86p8LvsSgcQ8H8Stn3MstidY",
  authDomain: "e-tiket-portal-ciledug.firebaseapp.com",
  projectId: "e-tiket-portal-ciledug",
  storageBucket: "e-tiket-portal-ciledug.firebasestorage.app",
  messagingSenderId: "977911938379",
  appId: "1:977911938:web:0a116e4ed5ff60c65afcce"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Pesan background diterima", payload);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = new URL(
    event.notification.data?.url || "./",
    self.location.origin
  ).href;

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true })
      .then((windows) => {
        for (const client of windows) {
          if ("focus" in client) {
            client.navigate(target);
            return client.focus();
          }
        }
        return clients.openWindow(target);
      })
  );
});
