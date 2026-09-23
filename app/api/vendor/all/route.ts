import connectMongo from "@/app/lib/connectMongo";
import Item from "@/app/models/items";
import Vendor from "@/app/models/vendors";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectMongo();
    try {
      const vendors = await Vendor.find({}).lean();

      const data = await Promise.all(
        vendors.map(async (v) => {
          const items = await Item.find({ vendorId: v._id });
          return {
            ...v,
            items,
          };
        }),
      );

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
