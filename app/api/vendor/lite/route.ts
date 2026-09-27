import connectMongo from "@/app/lib/connectMongo";
import Vendor from "@/app/models/vendors";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectMongo();
    try {
      const data = await Vendor.find({}).select("name description contact updatedAt _id ");

      return NextResponse.json({ status: true, data: data });
      
    } catch (e) {
      if (e instanceof Error)
        return NextResponse.json({ status: false, data: e.message });
    }
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
  }
};

