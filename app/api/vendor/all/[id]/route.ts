import connectMongo from "@/app/lib/connectMongo";
import Item from "@/app/models/items";
import Vendor from "@/app/models/vendors";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) => {
  try {
    await connectMongo();
    const { id } = await context.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ status: false, data: "Invalid ID format" });
    }

    const vendor = await Vendor.findById(id).lean()
    const items = await Item.find({ vendorId: vendor._id });

    const data = {
          ...vendor,
          items,
        };

    return NextResponse.json({ status: true, data: data });
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
  }
};
