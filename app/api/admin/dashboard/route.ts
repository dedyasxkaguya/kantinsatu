import connectMongo from "@/app/lib/connectMongo";
import Item from "@/app/models/items";
import Order from "@/app/models/orders";
import User from "@/app/models/user";
import Vendor from "@/app/models/vendors";
import "@/app/models/vendors";
import "@/app/models/items";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectMongo();

    const items = await Item.find({}).populate("vendorId");
    const vendors = await Vendor.find({});
    const orders = await Order.find({}).populate("itemId");
    const users = await User.find({});
    const vendorItems = vendors.map((a) => {
      const vendorItem = items.filter(
        (item) => String(a._id) == String(item.vendorId!._id),
      );

      return {
        ...a.toObject(),
        items: vendorItem,
      };
    });

    const data = {
      items: items,
      vendors: vendorItems,
      orders: orders,
      users: users,
    };

    return NextResponse.json({ status: true, data: data });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    }
  }
};
