import { Client, LocalAuth } from "whatsapp-web.js";
import qrcode from "qrcode-terminal";
import { OrderInterfaceFull } from "./order";
import { formatRupiah } from "./currency";
import { formatDayAndmonthalsoYearShort } from "./time";

export interface OrderChatInterface {
  namaVendor: string;
  namaItem: string;
  banyakPesanan: number;
  satuan: string;
  idPemesanan: string;
  namaPemesan: string;
  kelasPemesan: string;
  kontakPemesan: string;
  totalHarga: number;
  catatanPemesanan: string;
}

// Deklarasi global agar tidak membuat instance baru saat Hot-Reload Next.js
declare global {
  var whatsappClient: Client | undefined;
  var isWhatsAppReady: boolean | undefined;
}

let client: Client;

// 1. Tentukan path executable berdasarkan environment
const getExecutablePath = () => {
  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    return process.env.PUPPETEER_EXECUTABLE_PATH;
  }
  if (process.env.NODE_ENV === "production") {
    // Path bawaan Chromium dari Nixpacks di Railway
    return "/usr/bin/chromium-browser";
  }
  // Path lokal kamu
  return "/usr/bin/brave-browser";
};

// 2. Pastikan TIDAK dijalankan saat Next.js sedang "Build Phase"
const isBuilding = process.env.NEXT_PHASE === "phase-production-build";

if (!global.whatsappClient && !isBuilding) {
  global.whatsappClient = new Client({
    authStrategy: new LocalAuth({ dataPath: "./.wbm_session" }),
    webVersionCache: {
      type: "remote",
      remotePath:
        "https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/2.2412.54.html",
    },
    puppeteer: {
      headless: true,
      executablePath: getExecutablePath(),
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--disable-accelerated-2d-canvas",
        "--no-first-run",
        "--no-zygote",
        "--disable-gpu",
      ],
    },
  });

  client = global.whatsappClient;

  client.on("qr", async (qr) => {
    // Jika kamu ingin menggunakan Pairing Code (Nomor HP):
    try {
      const phoneNumber = "6285117237915"; // Ganti dengan nomor WhatsApp bot kamu
      const pairingCode = await client.requestPairingCode(phoneNumber);
      console.log("========================================");
      console.log("KODE PAIRING WHATSAPP KAMU:", pairingCode);
      console.log("========================================");
    } catch (error) {
      console.error("Gagal mendapatkan pairing code, fallback ke QR:", error);
      console.log("Scan QR Code ini:");
      qrcode.generate(qr, { small: true });
    }
  });

  client.on("ready", async () => {
    global.isWhatsAppReady = true;
    console.log("WhatsApp Web Siap Digunakan!");
  });

  client.on("auth_failure", (msg) => {
    console.error("Autentikasi WhatsApp gagal:", msg);
    global.isWhatsAppReady = false;
  });

  client.on("disconnected", (reason) => {
    console.log("WhatsApp terputus:", reason);
    global.isWhatsAppReady = false;
    global.whatsappClient = undefined;
  });

  client.on("loading_screen", (percent, message) => {
    console.log("LOADING SCREEN:", percent, message);
  });

  client.on("authenticated", () => {
    console.log("WhatsApp BERHASIL terautentikasi!");
  });

  client.on("auth_failure", (msg) => {
    console.error("Autentikasi Gagal:", msg);
  });

  client.initialize();
} else if (global.whatsappClient) {
  client = global.whatsappClient;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Fungsi pengaman untuk memastikan client benar-benar siap sebelum mengeksekusi aksi
async function ensureClientReady(): Promise<Client> {
  if (!global.whatsappClient) {
    throw new Error("WhatsApp Client belum diinisialisasi.");
  }

  let attempts = 0;
  const maxAttempts = 30; // Cek selama maksimal 30 detik

  while (!global.isWhatsAppReady) {
    if (attempts >= maxAttempts) {
      throw new Error(
        "Timeout: WhatsApp gagal siap dalam waktu yang ditentukan.",
      );
    }
    console.log("Menunggu WhatsApp Web benar-benar siap...");
    await delay(1000);
    attempts++;
  }

  return global.whatsappClient;
}

export async function sendWhatsAppMessage({
  phones,
  message,
}: {
  phones: string[];
  message: string;
}) {
  const readyClient = await ensureClientReady();

  try {
    for (const phone of phones) {
      let cleaned = phone.replace(/\D/g, "");
      if (cleaned.startsWith("0")) {
        cleaned = "62" + cleaned.slice(1);
      }
      const chatId = `${cleaned}@c.us`;

      await delay(14400);

      console.log(`Mengirim pesan ke ${chatId}...`);
      await readyClient.sendMessage(chatId, message, {
        linkPreview: true,
      });

      console.log("Menunggu preview selesai dimuat...");
      await delay(5000);

      console.log(`Pesan terkirim ke ${chatId}`);
    }
    return { success: true };
  } catch (error) {
    console.error("Gagal mengirim pesan:", error);
    throw error;
  }
}

export const sendOrderMessage = async (
  phone: string,
  data: OrderInterfaceFull,
) => {
  try {
    const readyClient = await ensureClientReady();

    let cleaned = phone.replace(/\D/g, "");
    if (cleaned.startsWith("0")) {
      cleaned = "62" + cleaned.slice(1);
    }
    const chatId = `${cleaned}@c.us`;

    await delay(14400);

    const message = `https://temooin.vercel.app \n\nHalo *${data.itemId.vendorId.name}*,

Ada pesanan baru masuk dari *temoo.in*! 🎉

📋 *DETAIL PEMESANAN*
- *ID Pemesanan* : *
${data._id}*
- *Nama Pemesan* : 
${data.name}
- *Kelas*        : 
${data.className.toUpperCase()}
- *No. WhatsApp* : 
${data.contact}
- *Waktu Pemesanan* : 
${formatDayAndmonthalsoYearShort(data.createdAt)}

🛒 *RINCIAN PESANAN*
- *Item*         : 
${data.itemId.name}
- *Jumlah*       : 
${data.qty} ${
      data.itemId.type.toLowerCase() == "makanan"
        ? " Porsi"
        : data.itemId.type.toLowerCase() == "minuman"
          ? " Gelas"
          : data.itemId.type.toLowerCase() == "snacks"
            ? " Buah"
            : " Pcs"
    }
- *Total Harga*  : 
${formatRupiah(data.qty * data.itemId.price)}
- *Catatan*      : 
${data.note ? data.note.trim() : "-"}

Silakan hubungi pembeli untuk konfirmasi atau cek detail lengkapnya melalui dashboard vendor di:
https://temooin.vercel.app

Terima kasih atas kerjasamanya! 🙏`;

    console.log("Menunggu preview selesai dimuat...");
    await delay(8000);

    await readyClient.sendMessage(chatId, message, {
      linkPreview: true,
    });

    return true;
  } catch (error) {
    console.error("Gagal mengirim pesan order:", error);
    throw error;
  }
};
