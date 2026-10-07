// `import mongoose from "mongoose";
// import { CommentInterface } from "../lib/comment";
// import connectMongo from "../lib/connectMongo";
// import Comment from "../models/comments";
// import Item from "../models/items";
// import User from "../models/user";

// const getRandomElement = <T>(arr: T[]): T =>
//   arr[Math.floor(Math.random() * arr.length)];

// const seedComments = async () => {
//   try {
//     await connectMongo();
//     const items = await Item.find({}).exec();
//     const itemsArray: mongoose.Types.ObjectId[] = items.map((item) => item._id);
//     const Users = await User.find({}).exec();
//     const usersArray: mongoose.Types.ObjectId[] = Users.map((user) => user._id);

//     if (itemsArray.length === 0) {
//       console.log({
//         status: false,
//         data: "Data Item kosong. Jalankan seed Item terlebih dahulu!",
//       });
//       process.exit(1);
//     }

//     const commentItems: CommentInterface[] = [];

//     for (let i = 0; i < 128; i++) {
//       const randomItem = getRandomElement(itemsArray);
//       const randomUser = getRandomElement(usersArray);

//       commentItems.push({
//         itemId: randomItem,
//         userId: randomUser,
//         rating: Math.floor(Math.random() * 6),
//         text: `This is a sample comment ${i + 1}`,
//         show: true,
//       });
//     }

//     await connectMongo();
//     try {
//       await Comment.deleteMany({});
//       await Comment.insertMany(commentItems);
//       console.log("Successfully insert comment data");
//     } catch (e) {
//       if (e instanceof Error) console.error(e.message);
//       else console.error("An unknown error occurred");
//     }
//   } catch (e) {
//     if (e instanceof Error) console.error(e.message);
//     else console.error("An unknown error occurred");

//     return;
//   }
// };

// seedComments();`