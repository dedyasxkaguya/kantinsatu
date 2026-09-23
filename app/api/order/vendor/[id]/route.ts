import connectMongo from "@/app/lib/connectMongo";
import "@/app/models/user";
import "@/app/models/items";
import "@/app/models/details";
import Order from "@/app/models/orders";
import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { OrderInterface } from "@/app/lib/order";
import Vendor from "@/app/models/vendors";

export const GET = async (
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    await connectMongo();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { status: false, message: "ID Vendor tidak valid" },
        { status: 400 },
      );
    }

    const data = await Order.find({})
      .populate({
        path: "itemId",
        match: { vendorId: new mongoose.Types.ObjectId(id) },
      })
      .populate({
        path: "userId",
        select: "-password -username",
        populate: {
          path: "detailId",
        },
      })
      .exec();

    const filteredData: OrderInterface[] = data.filter(
      (order) => order.itemId.vendorId,
    );

    return NextResponse.json({ status: true, data: filteredData });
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