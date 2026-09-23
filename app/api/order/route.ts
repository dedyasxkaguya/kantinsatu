import connectMongo from "@/app/lib/connectMongo";
import "@/app/models/user";
import "@/app/models/items";
import "@/app/models/details";
import Order from "@/app/models/orders";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectMongo();

    const data = await Order.find({});

    return NextResponse.json({ status: true, data });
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

export const POST = async (request: NextRequest) => {
  try {
    await connectMongo();

    const body = await request.json();

    const { itemId, name, contact, className, note, qty } = body;

    const data = await Order.create({
      itemId,
      name,
      contact,
      className,
      note,
      qty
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
export const PUT = async (request: NextRequest) => {
  try {
    await connectMongo();

    const body = await request.json();

    const { itemId, userId, note } = body;

    const data = await Order.create({ itemId, userId, note });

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
