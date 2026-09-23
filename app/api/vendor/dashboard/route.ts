import connectMongo from "@/app/lib/connectMongo";
import { OrderInterface } from "@/app/lib/order";
import { checkUser } from "@/app/lib/user";
import Item from "@/app/models/items";
import "@/app/models/items";
import Order from "@/app/models/orders";
import "@/app/models/vendors";
import Vendor from "@/app/models/vendors";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (request: NextRequest) => {
  try {
    await connectMongo();

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    const res = await checkUser()

    console.log(await res)

    const vendors = await Vendor.findById(token).lean()

    const items = await Item.find({
      vendorId: token,
    }).populate("vendorId");

    const orders: OrderInterface[] = await Order.find().populate("itemId");

    const vendorOrders: OrderInterface[] = [];

    orders.forEach((a) => {
      if (a?.itemId?.vendorId == token) {
        vendorOrders.push(a);
      }
    });

    const data = {
      ...vendors,
      items,
      vendorOrders,
    };

    return NextResponse.json({ status: true, data: data });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    }
  }
};
