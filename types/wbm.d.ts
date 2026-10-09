declare module 'wbm' {
  export interface StartOptions {
    showBrowser?: boolean;
    qrCodeFileName?: string;
    authTimeout?: number;
    session?: boolean;
    qrCode?: (qrCode: string) => void;
    puppeteerOptions?;
  }

  export function start(options?: StartOptions): Promise;
  export function send(phones: string[], message: string): Promise;
  export function end(): Promise<void>;

  const wbm: {
    start: typeof start;
    send: typeof send;
    end: typeof end;
  };

  export default wbm;
}

// sendMessage({
//   phones: [
//     "6281211005944",
//     "6285892643479",
//     "628984357838",
//     "6285774566171",
//     "6285880062467",
//     "6285814827063",
//   ],
//   message: `Halo Temooers !!!,ini adalah pesan pertama dari aku, TEMOO, your canteen buddy, i really nice to meet you`,
//   mediaUrl:'https://res.cloudinary.com/dqrpbb4vc/image/upload/v1791532266/kantin/ieyfm367ypqrbzd157fv.png'
// });
