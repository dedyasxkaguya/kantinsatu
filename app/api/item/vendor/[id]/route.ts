import connectMongo from "@/app/lib/connectMongo";
import Comment from "@/app/models/comments";
import Item from "@/app/models/items";
import "@/app/models/vendors";
import "@/app/models/user";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    await connectMongo();
    const { id } = await params;
    const comments = await Comment.find({}).populate(
      "userId",
      "_id username name ",
    );
    const items = await Item.find({
      vendorId: new mongoose.Types.ObjectId(id),
    }).populate({
      path: "vendorId",
    });

    const data = items.map((item) => {
      const itemComments = comments.filter(
        (comment) => comment.itemId.toString() === item._id.toString(),
      );
      return {
        ...item.toObject(),
        comments: itemComments,
      };
    });

    return NextResponse.json({ status: true, data: data });
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
  }
};
