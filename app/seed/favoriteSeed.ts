import mongoose from "mongoose";
import { FavoriteInterface } from "../lib/favorite";
import { ItemInterface } from "../lib/items";
import { UserInterface } from "../lib/user";
import Favorite from "../models/favorites";
import Item from "../models/items";
import User from "../models/user";
import connectMongo from "../lib/connectMongo";

const getRandomElement = <T>(arr: T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];

const seedDatabase = async () => {
  await connectMongo();

  const users = (await User.find({}).exec()) as unknown as UserInterface[];
  const items = (await Item.find({}).exec()) as unknown as ItemInterface[];

  if (users.length === 0 || items.length === 0) {
    console.log("No users or items found to seed favorites.");
    return;
  }

  const itemArray = items.map((item) => item._id);

  console.log("Connecting To Database");

  try {
    const favoriteSeed: FavoriteInterface[] = [];
    users.forEach((user) => {
      const randomItem = getRandomElement(itemArray);
      favoriteSeed.push({
        userId: new mongoose.Types.ObjectId(user._id),
        itemId: new mongoose.Types.ObjectId(randomItem),
        createdAt: new Date(),
        updatedAt:new Date()
      });
    });
    Favorite.insertMany(favoriteSeed);
  } catch (e) {
    if (e instanceof Error) {
      console.log(e.message);
    } else {
      console.log("Unknown Message");
    }
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();
