import { Types } from "mongoose";

export interface CommentInterface {
  userId: UserInterface;
  itemId: Types.ObjectId;
  rating: number;
  text: string;
  show: boolean;
  isLiked?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UserInterface {
  _id: Types.ObjectId;
  name: string;
  username: string;
  
}