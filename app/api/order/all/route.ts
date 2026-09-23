import connectMongo from "@/app/lib/connectMongo";
import Order from "@/app/models/orders";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectMongo();

    const data = await Order.find({}).populate("itemId");

    return NextResponse.json({ status: true, data });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json(
        { status: false, data: e.message },
        { status: 500 },
      );
    }
    return NextResponse.json(
      { status: false, data: "Unknown error" },
      { status: 500 },
    );
  }
};