import mongoose, { Model } from "mongoose";

export interface UserModelInterface{
  name:string
  username:string
  password:string
  detailId?:mongoose.Types.ObjectId,
  role:string
}

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  {
    timestamps: true,
  },
);

const User:Model<UserModelInterface> = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
