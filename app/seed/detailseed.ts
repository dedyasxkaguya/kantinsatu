import connectMongo from "../lib/connectMongo"
import Detail from "../models/details";

const detailItems = [
    {
        userId:"6a964671a3b0c1a6a2ec4fc6",
        className:'XI-RPL',
        contact:'081211005944'
    }
]

const seeddetails = async () => {
    try {
    await connectMongo();
    try {
      await Detail.deleteMany({})
        await Detail.insertMany(detailItems)
        console.log("Successfully insert user data")
    } catch (e) {
      if (e instanceof Error) console.error(e.message);
    }
  } catch (e) {
    if (e instanceof Error) console.error(e.message);
  }
};

seeddetails();