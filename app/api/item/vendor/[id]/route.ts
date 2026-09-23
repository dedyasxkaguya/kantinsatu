import connectMongo from "@/app/lib/connectMongo";
import Item from "@/app/models/items";
import "@/app/models/vendors";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    await connectMongo();
    const { id } = await params;
    const items = await Item.find({
      vendorId: new mongoose.Types.ObjectId(id),
    }).populate({
      path: "vendorId",
    });

    return NextResponse.json({ status: true, data: items });
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
  }
};
