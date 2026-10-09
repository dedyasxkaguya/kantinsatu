import { Client, LocalAuth, MessageMedia } from 'whatsapp-web.js';
import qrcode from 'qrcode-terminal';

const client = new Client({
  authStrategy: new LocalAuth({ dataPath: './.wbm_session' }),
  puppeteer: {
    headless: true,
    // Arahkan langsung ke binary Brave di Linux kamu
    executablePath: '/usr/bin/brave-browser', 
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-accelerated-2d-canvas',
      '--no-first-run',
      '--no-zygote',
      '--disable-gpu',
    ],
  },
});

let isReady = false;

client.on('qr', (qr) => {
  console.log('Scan QR Code ini:');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  isReady = true;
  console.log('WhatsApp Web Siap Digunakan!');
});

client.initialize();

export async function sendWhatsAppMessage({ phones, message }: { phones: string[]; message: string }) {
  if (!isReady) {
    console.log('Menunggu WhatsApp Web siap...');
    await new Promise((resolve) => {
      const checkInterval = setInterval(() => {
        if (isReady) {
          clearInterval(checkInterval);
          resolve(true);
        }
      }, 1000);
    });
  }

  try {
    for (const phone of phones) {
      let cleaned = phone.replace(/\D/g, '');
      if (cleaned.startsWith('0')) {
        cleaned = '62' + cleaned.slice(1);
      }
      const chatId = `${cleaned}@c.us`;

      await client.sendMessage(chatId, message, {
        linkPreview:true
      });
      console.log(`Pesan terkirim ke ${chatId}`);
      setTimeout(() => {
        process.exit(1)
      }, 2000);
    }
    return { success: true };
  } catch (error) {
    console.error('Gagal mengirim pesan:', error);
    throw error;
  }
}

sendWhatsAppMessage({
  phones: [
    "6281211005944",
    // "6285892643479",
    // "628984357838",
    // "6285774566171",
    // "6285880062467",
    // "6285814827063",
  ],
  message: `https://temooin.vercel.app \n\n\nHalo Temooers!\nIni adalah pesan pertama dari aku, TEMOO, your canteen buddy. Really nice to meet you!\n\nYuk, cek layanan kami di sini:\nhttps://temooin.vercel.app\nhttps://temooin.vercel.app`,
});

