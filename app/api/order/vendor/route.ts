import connectMongo from "@/app/lib/connectMongo";
import Vendor from "@/app/models/vendors";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectMongo();
    const vendors = await Vendor.find({})

    return NextResponse.json({status:true,data:vendors})
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
  }
};
