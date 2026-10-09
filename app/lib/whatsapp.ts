import { Client, LocalAuth, MessageMedia } from "whatsapp-web.js";
import qrcode from "qrcode-terminal";
import fs from "fs";
import path from "path";

// ================= KONFIGURASI CLIENT =================

const client = new Client({
  authStrategy: new LocalAuth({ dataPath: "./.wbm_session" }),
  puppeteer: {
    headless: true,
    executablePath: "/usr/bin/brave-browser",
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
    ],
  },
});

let isReady = false;

client.on("qr", (qr) => {
  console.log("Scan QR Code ini:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  isReady = true;
  console.log("✅ WhatsApp Web Siap Digunakan!");
});

client.on("auth_failure", (msg) => {
  console.error("❌ Autentikasi gagal:", msg);
});

client.initialize();

// ================= HELPER FUNCTIONS =================

/**
 * Memastikan client sudah siap sebelum mengirim pesan
 */
async function ensureClientReady(): Promise<void> {
  if (isReady) return;
  console.log("⏳ Menunggu WhatsApp Web siap...");
  await new Promise((resolve) => {
    const checkInterval = setInterval(() => {
      if (isReady) {
        clearInterval(checkInterval);
        resolve(true);
      }
    }, 1000);
  });
}

/**
 * Mendapatkan MIME type berdasarkan ekstensi file
 */
function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  const mimeTypes: Record<string, string> = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".pdf": "application/pdf",
    ".mp4": "video/mp4",
  };
  return mimeTypes[ext] || "application/octet-stream";
}

/**
 * Helper untuk mengirim media ke banyak nomor sekaligus.
 * Dilengkapi dengan delay dan try-catch per nomor agar tidak crash total.
 */
async function sendMediaToPhones(
  phones: string[],
  media: MessageMedia,
  message: string,
) {
  for (const phone of phones) {
    // Format langsung ke @c.us tanpa algoritma konversi 62xxx
    const cleanNumber = phone.replace(/\D/g, "");
    const chatId = `${cleanNumber}@c.us`;

    try {
      await client.sendMessage(chatId, media, {
        caption: message,
        sendMediaAsDocument: true, // Bypass bug thumbnail WhatsApp Web
      });

      console.log(`✅ Media berhasil terkirim ke ${phone} (${chatId})`);

      // Jeda 2 detik antar pesan untuk menghindari rate-limit / bug internal
      await new Promise((r) => setTimeout(r, 2000));
    } catch (error) {
      if (error instanceof Error)
        console.error(`❌ Gagal mengirim ke ${phone}:`, error.message || error);
      // Lanjut ke nomor berikutnya meskipun satu gagal
      continue;
    }
  }
}

/**
 * Mengunduh media dari URL HTTPS
 */
async function fetchMediaFromUrl(
  url: string,
  filename: string,
): Promise<MessageMedia> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Gagal mengunduh file (${response.status}): ${response.statusText}`,
    );
  }

  const contentType = response.headers.get("content-type") || "image/png";
  const arrayBuffer = await response.arrayBuffer();
  const base64Data = Buffer.from(arrayBuffer).toString("base64");

  return new MessageMedia(contentType, base64Data, filename);
}

// ================= EXPORTED FUNCTIONS =================

/**
 * Mengirim pesan teks biasa
 */
export async function sendWhatsAppMessage({
  phones,
  message,
}: {
  phones: string[];
  message: string;
}) {
  try {
    await ensureClientReady();

    for (const phone of phones) {
      const chatId = `${phone.replace(/\D/g, "")}@c.us`;
      try {
        await client.sendMessage(chatId, message);
        console.log(`✅ Pesan terkirim ke ${phone}`);
        await new Promise((r) => setTimeout(r, 2000));
      } catch (error) {
        if (error instanceof Error)
          console.error(
            `❌ Gagal mengirim pesan ke ${phone}:`,
            error.message || error,
          );
        continue;
      }
    }
    return { success: true };
  } catch (error) {
    console.error("Gagal menjalankan pengiriman pesan:", error);
    throw error;
  }
}

/**
 * Mengirim media dari URL HTTPS
 */
export async function sendWhatsAppMedia({
  phones,
  message,
  mediaUrl,
  filename = "image.png",
}: {
  phones: string[];
  message: string;
  mediaUrl: string;
  filename?: string;
}) {
  try {
    await ensureClientReady();

    console.log("📥 Mengunduh media dari URL...");
    const media = await fetchMediaFromUrl(mediaUrl, filename);

    await sendMediaToPhones(phones, media, message);

    return { success: true };
  } catch (error) {
    console.error("Gagal mendownload atau mengirim media:", error);
    throw error;
  }
}

/**
 * Mengirim media dari file lokal di folder public
 */
export async function sendWhatsAppMediaFromFile({
  phones,
  message,
  mediaPath,
  filename,
}: {
  phones: string[];
  message: string;
  mediaPath: string; // Path relatif terhadap folder public
  filename: string;
}) {
  try {
    await ensureClientReady();

    // Resolve path absolut ke folder public
    const absolutePath = path.join(process.cwd(), "public", mediaPath);

    // Pastikan file ada sebelum dikirim
    if (!fs.existsSync(absolutePath)) {
      throw new Error(`File media tidak ditemukan di: ${absolutePath}`);
    }

    const stats = fs.statSync(absolutePath);
    const fileSizeInMB = stats.size / (1024 * 1024);
    if (fileSizeInMB > 5) {
      console.warn(
        `⚠️ PERINGATAN: Ukuran file ${fileSizeInMB.toFixed(2)} MB. Mungkin gagal diproses.`,
      );
    }

    console.log(`📂 Membaca media lokal (${fileSizeInMB.toFixed(2)} MB)...`);

    // Baca file menjadi base64 secara manual
    const fileData = fs.readFileSync(absolutePath, { encoding: "base64" });
    const mimeType = getMimeType(absolutePath);
    const media = new MessageMedia(mimeType, fileData, filename);

    console.log(
      `📦 Media siap. MIME: ${mimeType}, Base64 Length: ${fileData.length}`,
    );

    await sendMediaToPhones(phones, media, message);

    return { success: true };
  } catch (error) {
    console.error("Gagal membaca atau mengirim media dari file:", error);
    throw error;
  }
}

// ================= BLOK PENGUJIAN LANGSUNG =================

if (require.main === module) {
  (async () => {
    try {
      console.log("🚀 Memulai test pengiriman...");

      await sendWhatsAppMediaFromFile({
        phones: ["6281211005944"],
        message: `Halo Temooers !!!, ini adalah pesan pertama dari aku, TEMOO, your canteen buddy, i really nice to meet you`,
        mediaPath: "temoo.png",
        filename: "temoo.png",
      });

      console.log("🏁 Test selesai.");
    } catch (err) {
      console.error("💥 Test run gagal total:", err);
    } finally {
      // Opsional: Tutup client setelah test selesai jika dijalankan via CLI
      // await client.destroy();
    }
  })();
}
// sendWhatsAppMessage({
//   phones: [
//     "6281211005944",
//     "6285892643479",
//     "628984357838",
//     "6285774566171",
//     "6285880062467",
//     "6285814827063",
//   ],
//   message: `Halo Temooers !!!,ini adalah pesan pertama dari aku, TEMOO, your canteen buddy, i really nice to meet you`,
// });

// sendWhatsAppMedia({
//   phones: [
//     "6281211005944",
//     "6285892643479",
//     "628984357838",
//     "6285774566171",
//     "6285880062467",
//     "6285814827063",
//   ],
//   message: `Halo Temooers !!!,ini adalah pesan pertama dari aku, TEMOO, your canteen buddy, i really nice to meet you`,
//   mediaUrl:
//     "https://res.cloudinary.com/dqrpbb4vc/image/upload/v1791532266/kantin/ieyfm367ypqrbzd157fv.png",
// });
