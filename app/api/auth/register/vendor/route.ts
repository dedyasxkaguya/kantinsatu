import connectMongo from "@/app/lib/connectMongo";
import Vendor from "@/app/models/vendors";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (request: NextRequest) => {
  try {
    await connectMongo();
    const body = await request.json();
    const { uniqueId, name, contact, password } = await body;

    const data = await Vendor.create({ uniqueId, name, contact, password });

    if (data) {
        const response = NextResponse.json({
          status: true,
          data: {
            id: data._id,
            name: data.name,
            username: data.uniqueId,
            contact:data.contact
          },
        });
        response.cookies.set({
          name: "token",
          value: String(data._id),
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          path: "/",
          maxAge: 60 * 60 * 24 * 7,
        });
        return response;
      } else {
        return NextResponse.json({
          status: false,
          data: "Error, try again",
        });
      }

    // return NextResponse.json({ status: true, data: newData });
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
    else return NextResponse.json({ status: false, data: "Unknown Error" });
  }
};
