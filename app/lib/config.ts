// config.ts (buat file terpisah untuk konfigurasi)
export const WA_CONFIG = {
  // Delay sebelum mengirim pesan (ms) - sesuaikan sesuai kebutuhan
  PRE_SEND_DELAY: 5000,
  // Delay setelah mengirim untuk memastikan preview dimuat (ms)
  POST_SEND_PREVIEW_DELAY: 8000,
  // Batas waktu maksimal menunggu preview (ms)
  PREVIEW_TIMEOUT: 30000,
  // Path executable browser
  BROWSER_PATH: "/usr/bin/brave-browser",
};