import connectMongo from "@/app/lib/connectMongo";
import { NextRequest, NextResponse } from "next/server";
import Item from "@/app/models/items";
import '@/app/models/user';
import "@/app/models/vendors";
import { ItemInterfacePOST } from "@/app/lib/items";
import mongoose, { Types } from "mongoose";
import Comment from "@/app/models/comments";

export const GET = async () => {
  await connectMongo();

  try {
    const items = await Item.find({}).populate("vendorId");
    const comments = await Comment.find({}).populate("userId", "_id username name ");
    const data = items.map((item) => {
      const itemComments = comments.filter((comment) => comment.itemId.toString() === item._id.toString());
      return {
        ...item.toObject(),
        comments: itemComments,
      }
    })
    return NextResponse.json({ status: true, data: data });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    } else {
      return NextResponse.json({ status: false, data: "unknown error" });
    }
  }
};

export const POST = async (request: NextRequest) => {
  await connectMongo();
  try {
    const body: ItemInterfacePOST = await request.json();
    const { name, vendorId, price, photo, description, type } = body;

    if (!vendorId || !Types.ObjectId.isValid(String(vendorId))) {
      return NextResponse.json(
        { status: false, data: "Invalid or missing vendorId" },
        { status: 400 }
      );
    }

    // 2. Pass string directly to Mongoose (it casts strings to ObjectId automatically)
    const data = await Item.create({
      name,
      vendorId : String(vendorId),
      price,
      photo,
      description,
      type,
    });

    return NextResponse.json({ status: true, data: data }, { status: 201 });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message }, { status: 500 });
    }
    return NextResponse.json({ status: false, data: "unknown error" }, { status: 500 });
  }
};