import connectMongo from "@/app/lib/connectMongo";
import Comment from "@/app/models/comments";
import { NextRequest, NextResponse } from "next/server";
import "@/app/models/items";
import "@/app/models/user";

export const GET = async (
  request: NextRequest,
  {params}: { params: Promise<{ id: string }> },
) => {
  try {
    await connectMongo();

    const {id} = await params;

    const comment = await Comment.findById(id).populate("userId", " -password");

    return NextResponse.json({ status: false, data: comment });
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
    else return NextResponse.json({ status: false, data: "Unknown Error" });
  }
};

export const PATCH = async (
  request: NextRequest,
  {params}: { params: Promise<{ id: string }> },
) => {
  try {
    await connectMongo();

    const {id} = await params;

    const body = await request.json()

    const comment = await Comment.findByIdAndUpdate(id, 
        {$set:body},
        {new:true, runValidators:true}
    ).populate("userId", " -password");

    return NextResponse.json({ status: false, data: comment });
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
    else return NextResponse.json({ status: false, data: "Unknown Error" });
  }
};
