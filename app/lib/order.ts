import axios from "axios";
import { FavoriteItemsInterface, ItemInterface } from "./items";
import { userOrderInterface } from "./userOrder";
import { checkUser } from "./user";
import { sendOrderMessage } from "./whatsapp";
import { VendorInterface } from "./vendor";

export interface OrderInterfaceTopLevel {
  status: boolean;
  data: OrderInterface[];
}
export interface OrderUpdateTopLevel {
  status: boolean;
  data: OrderInterface;
}

export interface OrderInterface {
  _id: string;
  itemId: ItemID;
  name: string;
  contact: string;
  className: string;
  note: string;
  status: string;
  qty: number;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}
export interface OrderInterfaceFull {
  _id: string;
  itemId: ItemIDFull;
  name: string;
  contact: string;
  className: string;
  note: string;
  status: string;
  qty: number;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ItemID {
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
export interface ItemIDFull {
  _id: string;
  vendorId: VendorInterface;
  name: string;
  photo: string;
  price: number;
  description: string;
  type: string;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}

export const findOrder = async (id: string) => {
  try {
    const response = await axios.get<OrderUpdateTopLevel>(
      `/api/order/find/${id}`,
    );
    const data = await response.data;
    return data;
  } catch {
    return;
  }
};

export const getAllOrders = async () => {
  try {
    const response = await axios.get<OrderInterfaceTopLevel>("/api/order/all");
    const data = response.data;
    return data.data as OrderInterface[];
  } catch (e) {
    if (e instanceof Error) return [];
  }
  return [];
};

export const updateOrderApprove = async (id: string) => {
  try {
    const response = await axios.patch<OrderUpdateTopLevel>(
      `/api/order/find/${id}`,
      {
        status: "approved",
      },
    );
    const data = await response.data;
    return data;
  } catch {
    return;
  }
};
export const updateOrderReject = async (id: string) => {
  try {
    const response = await axios.patch<OrderUpdateTopLevel>(
      `/api/order/find/${id}`,
      {
        status: "rejected",
      },
    );
    const data = await response.data;
    return data;
  } catch {
    return;
  }
};

export const deleteOrder = async (id: string) => {
  try {
    const response = await axios.delete<OrderUpdateTopLevel>(
      `/api/order/find/${id}`,
    );
    const data = await response.data;
    return data;
  } catch {
    return;
  }
};
export const addOrder = async (
  itemId: string,
  name: string,
  contact: string,
  className: string,
  note: string,
  qty: number,
) => {
  try {
    // const fContact = `0${contact}`
    const response = await axios.post<{
      status: boolean;
      data: OrderInterfaceFull;
    }>(`/api/order`, {
      itemId,
      name,
      contact,
      className,
      note,
      qty,
    });
    const data = await response.data;
    console.log(response.data)
    return data;
  } catch {
    return;
  }
};

export const addOrders = (a: string) => {
  const localData = localStorage.getItem("orders");
  const orderList: string[] = localData ? JSON.parse(localData) : [""];

  if (orderList.includes(a)) {
    console.log("Item Sudah ada");
    return;
  } else {
    if (orderList) {
      orderList.push(a);
      localStorage.setItem("orders", JSON.stringify(orderList));
      return orderList;
    } else {
      localStorage.setItem("orders", JSON.stringify([a]));
      return [a];
    }
  }
};

export const fetchOrders = async (): Promise<userOrderInterface[]> => {
  try {
    const user = await checkUser();
    if(user){
      const res = await axios.post<{status:boolean, data:userOrderInterface[]}>("/api/order/user/find",{
        userId: user._id,
      });
      console.log(res.data)
      return res.data.data;
    }else{
      return [];
    }
  } catch {
    return [];
  }
};

export const getVendorOrder = async (id: string) => {
  try {
    const res = await getAllOrders();
    const data = res.filter((a) => {
      return a.itemId.vendorId == id;
    });

    console.log(data);

    const dataOrder: ItemID[] = [];
    const dataOrderId: string[] = [];

    const resDataArray: FavoriteItemsInterface[] = [];

    data.map((a) => {
      if (dataOrderId.includes(a.itemId._id)) {
        console.log("Ada duplikat");
        const dataItem = resDataArray.find((item) => item._id == a.itemId._id);
        if(dataItem){
          dataItem.count += 1
        }
      } else {
        dataOrderId.push(a.itemId._id);
        dataOrder.push(a.itemId);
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
        resDataArray.push(dataItem);
      }
    });
    

    return resDataArray

  } catch {
    return [];
  }
};