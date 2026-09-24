import axios from "axios";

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

export const findOrder = async (id: string) => {
  try {
    const response = await axios.get<OrderUpdateTopLevel>(`/api/order/find/${id}`);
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
      data: OrderInterface;
    }>(`/api/order`, {
      itemId,
      name,
      contact,
      className,
      note,
      qty,
    });
    const data = await response.data;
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

export const fetchOrders = async (): Promise<OrderInterface[]> => {
  try {
    const localData = localStorage.getItem("orders");
    console.log("lolos tahap satu");
    if (!localData) return [];
    console.log("lolos tahap dua");
    const orderIds: string[] = JSON.parse(localData);
    if (!Array.isArray(orderIds) || orderIds.length === 0) return [];
    console.log("lolos tahap tiga");

    const orderSet = new Set(orderIds);

    const orders: OrderInterface[] = await getAllOrders();

    console.log("lolos tahap empat");
    console.log(orderSet)
    console.log(orders)
    return orders.filter((order) => orderSet.has(order._id));
  } catch {
    console.log("emang error");
    return [];
  }
};
