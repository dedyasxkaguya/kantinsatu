
import connectMongo from "@/app/lib/connectMongo";
import { UserInterface } from "@/app/lib/user";
import { VendorInterface } from "@/app/lib/vendor";
import User from "@/app/models/user";
import Vendor from "@/app/models/vendors";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {

    await connectMongo()

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (token) {
      const data:UserInterface|null = await User.findOne({ _id: token });
      if (data) return NextResponse.json({ status: true, data: data });
      if(!data){
        const dataVendor:VendorInterface|null = await Vendor.findOne({ _id: token });
        if (dataVendor) {
          const result:UserInterface = {
            _id:dataVendor._id,
            name:dataVendor.name,
            password:dataVendor.password,
            role:"vendor",
            username:dataVendor.uniqueId
          }

          return NextResponse.json({ status: true, data: result });
        }
      }
    }
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
  }
};
