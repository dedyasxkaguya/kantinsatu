import connectMongo from "@/app/lib/connectMongo";
import Order from "@/app/models/orders";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    await connectMongo();
    const {id} = await params;

    const data = await Order.findById(id).populate({
      path:'itemId',
      populate:{
        path:'vendorId'
      }
    });

    return NextResponse.json({ status: true, data: data });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json(
        { status: false, data: e.message },
        { status: 500 },
      );
    }
    return NextResponse.json(
      { status: false, data: "Unknown error" },
      { status: 500 },
    );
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
    const order = await Order.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true },
    );
    return NextResponse.json({ status: true, data: order });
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
    const order = await Order.findByIdAndDelete(id);
    return NextResponse.json({ status: true, data: order });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    } else {
      return NextResponse.json({ status: false, data: "Unknown Error" });
    }
  }
};
