import connectMongo from "@/app/lib/connectMongo";
import { UserInterface } from "@/app/lib/user";
import { VendorInterface } from "@/app/lib/vendor";
import User from "@/app/models/user";
import Vendor from "@/app/models/vendors";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectMongo();
    const users = await User.find().lean();

    return NextResponse.json({ status: true, data: users });
  } catch (e) {
    if (e instanceof Error) {
      return NextResponse.json({ status: false, data: e.message });
    } else {
      return NextResponse.json({ status: false, data: "unknown error" });
    }
  }
};

export const POST = async (request: NextRequest) => {
  try {
    await connectMongo();
    const body = await request.json();
    const { username, password } = body;

    if (username && password) {
      const data: UserInterface | null = await User.findOne({
        username: username,
        password: password,
      });
      if (data !== null) {
        const response = NextResponse.json({
          status: true,
          data: {
            id: data._id,
            name: data.name,
            username: data.username,
            role: data.role,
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
        const data: VendorInterface | null = await Vendor.findOne({
          uniqueId: username,
          password: password,
        });
        if (data !== null) {
          const response = NextResponse.json({
            status: true,
            data: {
              id: data._id,
              name: data.name,
              uniqueId: data.uniqueId,
              role: "vendor",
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
            data: "Invalid username or password",
          });
        }
      }
    } else {
      return NextResponse.json({
        status: false,
        data: "Invalid username or password",
      });
    }
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
  }
};
