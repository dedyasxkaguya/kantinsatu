import axios from "axios";
import mongoose from "mongoose";
import { ItemInterface } from "./items";
import { VendorInterface } from "./vendor";
import { OrderInterface } from "./order";
import { UserInterface } from "./user";

export interface AdminDashboardTopLevel {
  status: boolean;
  data: AdminDashboardData;
}

export interface AdminDashboardData {
  items: ItemInterface[];
  vendors: VendorInterface[];
  orders: OrderInterface[];
  users: UserInterface[];
}

export interface Vendor {
  _id: mongoose.Types.ObjectId;
  name: string;
  description: string;
  contact: string;
  uniqueId: string;
  password: string;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
  items?: Item[];
}

export interface Item {
  _id: string;
  vendorId: Vendor;
  name: string;
  photo: string;
  price: number;
  description: string;
  type: string;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  _id: string;
  itemId: string;
  userId: mongoose.Types.ObjectId;
  note: string;
  status: string;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  _id: mongoose.Types.ObjectId;
  name: string;
  username: string;
  password: string;
  detailId?: string;
  role: string;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}

export const getDashboardData = async () => {
  try {
    const response = await axios.get<AdminDashboardTopLevel>(
      "/api/admin/dashboard",
    );
    const data = await response.data;
    return data;
  } catch {
    return;
  }
};
