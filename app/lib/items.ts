export interface TopLevel {
  status: boolean;
  data: ItemInterface[];
}

export interface ItemInterface {
  _id: string;
  vendorId: VendorID;
  name: string;
  photo: string;
  price: number;
  description: string;
  comments?: CommentInterface[];
  type: string;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface VendorID {
  _id: string | mongoose.Types.ObjectId;
  name: string;
  description: string;
  contact: string;
  uniqueId: string;
  password: string;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ItemInterfacePOST {
  vendorId: VendorID | Types.ObjectId;
  name: string;
  photo: string;
  price: number;
  description: string;
  type: string;
}

export interface TopLevelUpdate {
  status: boolean;
  data: ItemInterface;
}

export interface FavoriteItemsInterface {
  _id: string;
  vendorId: string;
  name: string;
  photo: string;
  price: number;
  comments?: CommentInterface[];
  description: string;
  type: string;
  count: number;
  updatedAt: Date;
}

import axios from "axios";
import mongoose, { Types } from "mongoose";
import {
  addFavoriteAPI,
  getFavoritesData,
  getUserFavorites,
  ItemInterfaceFavorite,
  UserFavoriteInterface,
} from "./favorite";
import { checkUser } from "./user";
import { CommentInterface } from "./comment";

export const getAllItems = async () => {
  try {
    const response = await axios.get<TopLevel>("/api/item");
    const data = response.data;
    return data.data as ItemInterface[];
  } catch (e) {
    if (e instanceof Error) return [];
  }
  return [];
};

export const getSomeItems = async (count: number) => {
  try {
    const response = await axios.get<TopLevel>("/api/item");
    const data = response.data;
    return data.data.slice(0, count) as ItemInterface[];
  } catch (e) {
    if (e instanceof Error) return [];
  }
  return [];
};

export const addItem = async ({
  vendorId,
  name,
  photo,
  price,
  description,
  type,
}: ItemInterfacePOST) => {
  if (!vendorId || !name || !photo || !price || !description || !type) {
    return [];
  }
  try {
    const response = await axios.post<TopLevel>("/api/item", {
      vendorId: vendorId._id,
      name: name,
      photo: photo,
      price: price,
      description: description,
      type: type,
    });
    const data = response.data;
    return data;
  } catch (e) {
    if (e instanceof Error) return [];
  }
  return [];
};

export const itemFilter = (
  data: ItemInterface[],
  type: string,
  classId: string,
) => {
  return data.filter((a) => {
    return (
      a.type.toLowerCase().includes(type.toLowerCase()) &&
      a.vendorId.name.includes(classId)
    );
  });
};

export const updateItem = async (
  id: string,
  name: string,
  price: number,
  description: string,
  type: string,
) => {
  try {
    const response = await axios.patch<TopLevelUpdate>(`/api/item/find/${id}`, {
      name: name,
      price: price,
      description: description,
      type: type,
    });
    const data = await response.data;
    return data;
  } catch {
    return;
  }
};

export const findItem = async (id: string) => {
  try {
    const response = await axios.get<{ status: boolean; data: ItemInterface }>(
      `/api/item/find/${id}`,
    );
    const data = response.data;
    return data;
  } catch {
    return;
  }
};
export const deleteItem = async (id: string) => {
  try {
    const response = await axios.delete<{
      status: boolean;
      data: ItemInterface;
    }>(`/api/item/find/${id}`);
    const data = response.data;
    return data;
  } catch {
    return;
  }
};

export const checkFavoriteItem = async (a: string) => {
  // const localData = localStorage.getItem("favorites");
  const res = await getUserFavorites();
  if (res) {
    const data = res.data;
    const localData = data.map((item) => item.itemId._id.toString());

    console.log(localData);
    if (localData == null) return false;
    if (localData.includes(a)) {
      return true;
    } else {
      return false;
    }
  }else{
    return false
  }
};

const apiAddFavorite = async (a: string) => {
  try {
    const user = await checkUser();
    if (user) {
      const res = await addFavoriteAPI(a, user._id);
      console.log(res);
    }
  } catch {
    return;
  }
};

export const addFavorite = (a: string) => {
  const localData = localStorage.getItem("favorites");
  const favoriteList: string[] = localData ? JSON.parse(localData) : [""];

  if (favoriteList.includes(a)) {
    console.log("Item Sudah ada");
    return;
  } else {
    if (favoriteList) {
      apiAddFavorite(a);
      favoriteList.push(a);
      localStorage.setItem("favorites", JSON.stringify(favoriteList));
      return favoriteList;
    } else {
      localStorage.setItem("favorites", JSON.stringify([a]));
      return [a];
    }
  }
};

export const fetchFavoriteItems = async (): Promise<
  UserFavoriteInterface[]
> => {
  try {
    const data = await getUserFavorites();
    console.log(data);
    if (data) {
      return data.data;
    } else {
      return [];
    }
  } catch {
    return [];
  }
};

export const getMostFavoritedItem = async (vendorId: string) => {
  try {
    const res = await getFavoritesData();
    const dataFavorite: FavoriteItemsInterface[] = [];
    const dataResult: string[] = [];
    if (res) {
      const data = res.data.filter((a) => {
        return String(a.itemId.vendorId) == String(vendorId);
      });
      data.map((a) => {
        if (dataResult.includes(a.itemId._id)) {
          const item = dataFavorite.find((item) => item._id == a.itemId._id);
          if (item) {
            item.count += 1;
          }
        } else {
          dataResult.push(a.itemId._id);
          const dataItem: FavoriteItemsInterface = {
            _id: a.itemId._id,
            name: a.itemId.name,
            description: a.itemId.description,
            photo: a.itemId.photo,
            type: a.itemId.type,
            price: a.itemId.price,
            updatedAt: a.itemId.updatedAt,
            vendorId: a.itemId.vendorId,
            count: 1,
          };
          dataFavorite.push(dataItem);
        }
      });
      return dataFavorite;
    }
  } catch {
    return;
  }
};
