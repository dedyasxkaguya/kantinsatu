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

import axios from "axios";
import mongoose, { Types } from "mongoose";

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

export const checkFavoriteItem = (a: string) => {
  const localData = localStorage.getItem("favorites");
  if (localData == null) return false;
  if (localData.includes(a)) {
    return true;
  } else {
    return false;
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
      favoriteList.push(a);
      localStorage.setItem("favorites", JSON.stringify(favoriteList));
      return favoriteList;
    } else {
      localStorage.setItem("favorites", JSON.stringify([a]));
      return [a];
    }
  }
};

export const fetchFavoriteItems = async (): Promise<ItemInterface[]> => {
  try {
    const localData = localStorage.getItem("favorites");
    if (!localData) return [];

    const favoriteIds: string[] = JSON.parse(localData);
    if (!Array.isArray(favoriteIds) || favoriteIds.length === 0) return [];

    const favoriteSet = new Set(favoriteIds);
    
    const items: ItemInterface[] = await getAllItems();

    return items.filter((item) => favoriteSet.has(item._id));
  } catch{
    return [];
  }
};
