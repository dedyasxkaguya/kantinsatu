import { VendorID } from "@/app/lib/items";
import { OrderInterface, OrderInterfaceFull } from "@/app/lib/order";
import { VendorInterface } from "@/app/lib/vendor";
import axios from "axios";

export const testChat = async () => {
  try {
    await axios.get<{ status: boolean; data: string }>(
      "https://singular-spray-aspect.ngrok-free.dev/chat",
      { withCredentials: true },
    );
    const res = await axios.get<{ status: boolean; data: string }>(
      "https://singular-spray-aspect.ngrok-free.dev/",
      { withCredentials: true },
    );
    console.log(res.data.data);
  } catch (e) {
    if (e instanceof Error) {
      console.log(e.message);
      return false;
    } else {
      console.log("Unknown Error");
      return false;
    }
  }
};

export const orderChat = async (order: OrderInterfaceFull) => {
  try {
    const res = await axios.post<{ status: boolean; data: OrderInterfaceFull }>(
      "https://singular-spray-aspect.ngrok-free.dev/chat/order",
      {
        order:order
      },
      { withCredentials: true },
    );
    if (res) {
      return res.data;
    } else {
      await axios.get<{ status: boolean; data: string }>(
        "https://singular-spray-aspect.ngrok-free.dev/chat/error",
        { withCredentials: true },
      );
      return {status:false, data:{}}; 
    }
  } catch (e) {
    if (e instanceof Error) {
      console.log(e.message);
      return {status:false, data:e.message}; 
    } else {
      console.log("Unknown Error");
      return {status:false, data:{}}; 
    }
  }
};
export const errorChat = async () => {
  try {
    await axios.get<{ status: boolean; data: string }>(
      "https://singular-spray-aspect.ngrok-free.dev/chat/error",
      { withCredentials: true },
    );
  } catch (e) {
    if (e instanceof Error) {
      console.log(e.message);
      return false;
    } else {
      console.log("Unknown Error");
      return false;
    }
  }
};
