import connectMongo from "@/app/lib/connectMongo";
import "@/app/lib/user";
import "@/app/models/orders";
import "@/app/models/items";
import UserOrder from "@/app/models/userOrder";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectMongo();
    const data = await UserOrder.find()
      .populate({
        path: "orderId",
        populate: {
          path: "itemId",
        },
      })
      .populate("userId");
    return NextResponse.json({ status: true, data: data });
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
    else 
      return NextResponse.json({ status: false, data: "Unknown Error" });
  }
};

export const POST = async (request: NextRequest) => {
  try {
    await connectMongo();
    const body = await request.json();
    const { userId } = await body;
    const data = await UserOrder.find({ userId: userId })
      .populate({
        path: "orderId",
        populate: {
          path: "itemId",
        },
      })
      .populate("userId");
    return NextResponse.json({ status: true, data: data });
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
    else 
      return NextResponse.json({ status: false, data: "Unknown Error" });
  }
};
