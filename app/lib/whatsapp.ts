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

if (!global.whatsappClient) {
  global.whatsappClient = new Client({
    authStrategy: new LocalAuth({ dataPath: "./.wbm_session" }),
    webVersionCache: {
      type: "remote",
      remotePath:
        "https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/2.2412.54.html",
    },
    puppeteer: {
      headless: true,
      // Menggunakan path dari environment variable, atau fallback otomatis berdasarkan environment
      executablePath: 
        process.env.PUPPETEER_EXECUTABLE_PATH || 
        (process.env.NODE_ENV === "production" ? "/usr/bin/chromium" : "/usr/bin/brave-browser"),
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

  client.on("qr", (qr) => {
    console.log("Scan QR Code ini:");
    qrcode.generate(qr, { small: true });
  });

  client.on("ready", async () => {
    global.isWhatsAppReady = true;
    console.log("WhatsApp Web Siap Digunakan!");

    // ==========================================
    // BLOK TESTING / PENGUJIAN OTOMATIS SAAT READY
    // ==========================================
    // try {
    //   await sendWhatsAppMessage({
    //     phones: ["6281211005944"],
    //     message: `https://temooin.vercel.app \n\nHalo Temooers!\nIni adalah pesan testing dari sistem TEMOO. Really nice to meet you!`,
    //   });
    // } catch (err) {
    //   console.error("Blok testing gagal mengirim pesan:", err);
    // }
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

  client.initialize();
} else {
  client = global.whatsappClient;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Fungsi pengaman untuk memastikan client benar-benar siap sebelum mengeksekusi aksi
async function ensureClientReady(): Promise<Client> {
  if (!global.whatsappClient) {
    throw new Error("WhatsApp Client belum diinisialisasi.");
  }

  while (!global.isWhatsAppReady) {
    console.log("Menunggu WhatsApp Web benar-benar siap...");
    await delay(1000);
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

      // Jeda sebelum mengirim (14400 ms)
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

    // Jeda sebelum mengirim pesan order (14400 ms)
    await delay(14400);

    const message = `https://temooin.vercel.app \n\nHalo *${data.itemId.vendorId.name}*,

Ada pesanan baru masuk dari *temoo.in*! 🎉

📋 *DETAIL PEMESANAN*
- *ID Pemesanan* : *${data._id}*
- *Nama Pemesan* : ${data.name}
- *Kelas*        : ${data.className.toUpperCase()}
- *No. WhatsApp* : ${data.contact}
- *Waktu Pemesanan* : ${formatDayAndmonthalsoYearShort(data.createdAt)}

🛒 *RINCIAN PESANAN*
- *Item*         : ${data.itemId.name}
- *Jumlah*       : ${data.qty} ${
      data.itemId.type.toLowerCase() == "makanan"
        ? " Porsi"
        : data.itemId.type.toLowerCase() == "minuman"
          ? " Gelas"
          : data.itemId.type.toLowerCase() == "snacks"
            ? " Buah"
            : " Pcs"
    }
- *Total Harga*  : ${formatRupiah(data.qty * data.itemId.price)}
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

// sendWhatsAppMessage({
//         phones: ["6281211005944"],
//         message: `https://temooin.vercel.app \n\n\n\n\n Halo Temooers!\nIni adalah pesan testing dari sistem TEMOO. Really nice to meet you!`,
//       });
const start = async () => {
  await sendWhatsAppMessage({
    phones: ["6281211005944"],
    message: `https://temooin.vercel.app \n\nHalo Temooers!\nIni adalah pesan testing dari sistem TEMOO. Really nice to meet you!\n\nSistem Chat telah berjalan !!!`,
  });
  process.exit()
}

start()