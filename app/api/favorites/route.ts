import connectMongo from "@/app/lib/connectMongo";
import Favorite from "@/app/models/favorites";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectMongo();
    const data = await Favorite.find({}).populate("itemId");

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

    const {itemId, userId} = await body

    const newData = await Favorite.create({itemId, userId})

    return NextResponse.json({ status: true, data: newData });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    } else {
      return NextResponse.json({ status: false, data: "Unknown Error" });
    }
  }
};
