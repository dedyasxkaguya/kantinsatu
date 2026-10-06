import connectMongo from "@/app/lib/connectMongo";
import Comment from "@/app/models/comments";
import Item from "@/app/models/items";
import "@/app/models/user";

import { NextRequest, NextResponse } from "next/server";

export const GET = async (
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    await connectMongo();
    const { id } = await params;
    const item = await Item.findById(id).populate("vendorId");
    const comments = await Comment.find({ itemId: id }).populate(
      "userId",
      "_id username name ",
    );
    const data = {
      ...item?.toObject(),
      comments: comments,
    };
    return NextResponse.json({ status: true, data: data });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    } else {
      return NextResponse.json({ status: false, data: "Unknown Error" });
    }
  }
};
export const DELETE = async (
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    await connectMongo();
    const { id } = await params;
    const item = await Item.findByIdAndDelete(id);
    return NextResponse.json({ status: true, data: item });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    } else {
      return NextResponse.json({ status: false, data: "Unknown Error" });
    }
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

    const item = await Item.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true },
    );

    return NextResponse.json({ status: true, data: item });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    } else {
      return NextResponse.json({ status: false, data: e });
    }
  }
};
