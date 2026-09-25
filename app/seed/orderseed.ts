import mongoose from "mongoose";
import connectMongo from "../lib/connectMongo";
import Item from "../models/items";
import Order from "../models/orders";

const sampleNotes = [
  "Pedas sedang, bumbu kacangnya dibanyakin ya kak.",
  "Manisnya sedikit aja (less sugar), es batu dikurangi.",
  "Tolong digoreng garing, gress dari penggorengan.",
  "Saus mayonnaise disatuin sama saus pedas.",
  "Pakai sedotan dan cup double biar gak cepat meleleh.",
  "Sambal kecapnya minta double ya.",
  "Minta cabai rawit hijau yang banyak.",
  "Plastik diikat kencang biar gak tumpah.",
  "Kuahnya dipisah biar gak mengembang.",
  "Jangan pakai sayur, tambah saus sambal.",
];

const studentData = [
  { name: "Lovega Callista Syah", className: "XII RPL" },
  { name: "Syeera dan Callyla", className: "XII RPL" },
  { name: "Fadhly Cahyo Wiyono", className: "XI TKJ 1" },
  { name: "Rizal, Dika", className: "XI TKJ 2" },
  { name: "Lintang Aisa Rani", className: "XII DKV" },
  { name: "Oka Julyan Pattimura", className: "XII RPL" },
  { name: "Putra Andriansyah", className: "XII RPL" },
  { name: "Ulyafiqah Luthfiyyah Fauzie", className: "XII RPL" },
  { name: "Irfan Azka Syamil", className: "XII RPL" },
  { name: "Muhammad Rakha Meivcky Pratama", className: "XII TKJ" },
  { name: "Adzan Ahlil Fiqri (abun)", className: "XI RPL" },
  { name: "Aryo Ajisadewo", className: "XI RPL" },
  { name: "Josias Johan Pelupessy", className: "XII SIJA" },
  { name: "Muhammad Al Zufar & Ridwan", className: "XI TKJ 2" },
  { name: "Nathanael Jethro Fernandez Tua Gultom", className: "XI SIJA" },
  { name: "Anggi Putri Kinanti", className: "XI DKV" },
];

const statuses = ["pending", "approved", "rejected"];

const getRandomElement = <T>(arr: T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];

export const seedOrders = async () => {
  console.log("connecting to database...");

  try {
    await connectMongo();

    const items = await Item.find({}).exec();
    const itemsArray: mongoose.Types.ObjectId[] = items.map((item) => item._id);

    if (itemsArray.length === 0) {
      console.log({
        status: false,
        data: "Data Item kosong. Jalankan seed Item terlebih dahulu!",
      });
      process.exit(1);
    }

    const orderSeed = [];

    for (let i = 0; i < 128; i++) {
      const randomItem = getRandomElement(itemsArray);
      const student = studentData[i % studentData.length];

      orderSeed.push({
        itemId: randomItem,
        name: student.name,
        contact: "081211005944",
        className: student.className,
        note: getRandomElement(sampleNotes),
        status: getRandomElement(statuses),
        qty: Math.round(Math.random() * 10),
      });
    }

    try {
      await Order.deleteMany({});
      await Order.insertMany(orderSeed);

      console.log({
        status: true,
        data: "Successfully Inserting dynamic data to Order collection",
      });
      process.exit(0);
    } catch (e) {
      if (e instanceof Error) console.log({ status: false, data: e.message });
      process.exit(1);
    }
  } catch (e) {
    if (e instanceof Error) console.log({ status: false, data: e.message });
    process.exit(1);
  }
};

seedOrders();
