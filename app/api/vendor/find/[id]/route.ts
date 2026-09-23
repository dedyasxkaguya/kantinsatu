import connectMongo from "@/app/lib/connectMongo";
import Item from "@/app/models/items";
import Vendor from "@/app/models/vendors";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export interface ParamsInterface {
  request: NextRequest;
  context: { params: Promise<{ id: string }> };
}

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

    const data = await Vendor.findById(id);

    return NextResponse.json({ status: true, data: data });
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
  }
};
export const PATCH = async (
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    await connectMongo();

    const { id } = await params;
    const body = await request.json();
    const vendor = await Vendor.findByIdAndUpdate(
      id,
      {
        $set: body,
      },
      {
        new:true, runValidators:true
      },
    );

    return NextResponse.json({ status: true, data: vendor });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    } else {
      return NextResponse.json({ status: false, data: "Unknown Error" });
    }
  }
};
