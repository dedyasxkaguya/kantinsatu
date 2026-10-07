import mongoose, { Types } from "mongoose";
import { ItemInterface } from "./items";
import axios from "axios";

export interface CommentInterface {
  userId: UserInterface;
  itemId: mongoose.Types.ObjectId;
  rating: number;
  text: string;
  show: boolean;
  isLiked?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
export interface CommentInterfacepost {
  userId: mongoose.Types.ObjectId;
  itemId: mongoose.Types.ObjectId;
  rating: number;
  text: string;
}

export interface UserInterface {
  _id: mongoose.Types.ObjectId;
  name: string;
  username: string;
  
}

export const addComment = async (text:string, user:string, item:ItemInterface)=>{
  const res = await axios.post('/api/comment',{
    userId:user,
    itemId:item._id,
    text
  })
  console.log(res.data)
}