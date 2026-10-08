import connectMongo from "@/app/lib/connectMongo";
import Comment from "@/app/models/comments";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectMongo();

    const data = await Comment.find({}).populate(
      "userId",
      "_id username name ",
    ).populate("itemId");

    return NextResponse.json({ status: false, data: data });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    } else {
      return NextResponse.json({ status: false, data: "unknown error" });
    }
  }
};

export const POST = async (request: NextRequest) => {
  try {
    await connectMongo();

    const body = await request.json();

    const { userId, itemId, rating, text } = await body;

    const data = await Comment.create({
      userId,
      itemId,
      rating,
      text,
    });
    return NextResponse.json({ status: true, data: data });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    } else {
      return NextResponse.json({ status: false, data: "unknown error" });
    }
  }
};
