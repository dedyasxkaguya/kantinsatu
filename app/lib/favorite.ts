import axios from "axios";
import mongoose from "mongoose";
import { checkUser } from "./user";
import { ItemInterface } from "./items";

export interface TopLevelFavoriteGetInterface {
  status: boolean;
  data: FavoriteGetInterface[];
}
export interface TopLevelFavoritePostInterface {
  status: boolean;
  data: FavoritePostInterface;
}
export interface FavoritePostInterface {
  itemId: string;
  userId: string;
}
export interface FavoriteGetInterface {
  itemId: ItemInterfaceFavorite;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FavoriteInterface {
  itemId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface ItemInterfaceFavorite {
  _id: string;
  vendorId: string;
  name: string;
  photo: string;
  price: number;
  description: string;
  type: string;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserFavoriteInterfaceTopLevel {
  status: boolean;
  data: UserFavoriteInterface[];
}

export interface UserFavoriteInterface {
  _id: string;
  userId: string;
  itemId: ItemInterface;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}

export const getFavoritesData = async () => {
  try {
    const res = await axios.get<TopLevelFavoriteGetInterface>("/api/favorites");
    const data = res.data;

    return data;
  } catch {
    return;
  }
};

export const addFavoriteAPI = async (itemId: string, userId: string) => {
  try {
    const res = await axios.post<TopLevelFavoritePostInterface>(
      "/api/favorites",
      {
        itemId: itemId,
        userId: userId,
      },
    );
    const data = await res.data;

    return data.data;
  } catch {
    return;
  }
};
export const getUserFavorites = async () => {
  try {
    const userRes = await checkUser();
    const userData = await userRes;

    if (userData) {
      const res = await axios.post<UserFavoriteInterfaceTopLevel>(
        "/api/favorites/user",
        {
          userId: userData._id,
        },
      );
      const data = res.data;
      return data;
    } else {
      return;
    }
  } catch {
    return;
  }
};
