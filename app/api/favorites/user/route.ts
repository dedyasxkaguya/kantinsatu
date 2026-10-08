import connectMongo from "@/app/lib/connectMongo";
import Favorite from "@/app/models/favorites";
import { NextRequest, NextResponse } from "next/server";
import "@/app/models/items"
import "@/app/models/vendors"
export const GET = async (request: NextRequest) => {
  try {
    await connectMongo();

    const body = await request.json();
    const { userId } = body;

    const data = await Favorite.find({ userId: userId }).populate("itemId");
    return NextResponse.json({ status: true, data: data });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    } else {
      return NextResponse.json({ status: false, data: "Unknown Error" });
    }
  }
};

export const POST = async (request: NextRequest) => {
  try {
    await connectMongo();

    const body = await request.json();
    const { userId } = body;

    const data = await Favorite.find({ userId: userId })
    .populate({
      path: "itemId",
      populate: {
        path: "vendorId",
      }
    })
    return NextResponse.json({ status: true, data: data });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    } else {
      return NextResponse.json({ status: false, data: "Unknown Error" });
    }
  }
};
