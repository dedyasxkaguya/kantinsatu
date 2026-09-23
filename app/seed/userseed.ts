import "dotenv/config";

import connectMongo from "../lib/connectMongo";
import { UserInterface } from "../lib/user";
import User from "../models/user";

const userItems: UserInterface[] = [
  {
    name: "Dedy As",
    username: "dedyas",
    password: "03120900",
    role: "admin",
    detailId:"6a9645919e297d332e13f210"
  },
  {
    name: "Admin 1",
    username: "admin",
    password: "adminadmin",
    role: "admin",
  },
  {
    name: "Admin X",
    username: "adminx",
    password: "admin123",
    role: "admin",
  },
  {
    name: "user test 1",
    username: "user",
    password: "123456",
    role: "user",
  },
];

const seedUser = async () => {
  try {
    await connectMongo();
    try {
      await User.deleteMany({})
        await User.insertMany(userItems)
        console.log("Successfully insert user data")
    } catch (e) {
      if (e instanceof Error) console.error(e.message);
    }
  } catch (e) {
    if (e instanceof Error) console.error(e.message);
  }
};

seedUser()