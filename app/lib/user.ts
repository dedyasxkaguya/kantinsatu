import axios from "axios";
import { NextResponse } from "next/server";

export interface TopLevelUserInterface {
  status: boolean;
  data: DataUserInterface;
}

export interface DataUserInterface {
  _id: string;
  name: string;
  username: string;
  password: string;
  role: string;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserInterface {
  _id?: string;
  name: string;
  username: string;
  role: string;
  password: string;
  detailId?: string;
}

export const loginUser = async (username: string, password: string) => {
  try {
    if (!username || !password) {
      return;
    }
    const response = await axios.post<TopLevelUserInterface>("/api/auth", {
      username: username,
      password: password,
    });
    return response.data as TopLevelUserInterface;
  } catch (e) {
    if (e instanceof Error) console.log(e.message);
  }
};
export const registerUser = async (
  username: string,
  password: string,
  name: string,
) => {
  try {
    if (!username || !password || !name) {
      return;
    }
    const response = await axios.post<TopLevelUserInterface>(
      "/api/auth/register",
      {
        username: username,
        password: password,
        name: name,
      },
    );
    return response.data as TopLevelUserInterface;
  } catch (e) {
    if (e instanceof Error) console.log(e.message);
  }
};

export const checkUser = async () => {
  try {
    const response = await axios.get<TopLevelUserInterface>("/api/auth/check");
    const data = await response.data;
    return data.data;
  } catch (e) {
    if (e instanceof Error) return;
  }
};

export const getUser = async () => {
  try {
    const response = await axios.get<{status:boolean, data:UserInterface[]}>("/api/auth")
    const data = response.data

    return data.data
  } catch{
    return
  }
};
