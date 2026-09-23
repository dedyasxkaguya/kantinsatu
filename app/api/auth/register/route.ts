import connectMongo from "@/app/lib/connectMongo";
import User from "@/app/models/user";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (request: NextRequest) => {
  try {
    await connectMongo();
    const body = await request.json();
    const { username, password, name } = body;

    if (username && password && name) {
      const data = await User.create({
        username: username,
        password: password,
        name: name,
        role: "user",
      });
      if (data) {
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
        return NextResponse.json({
          status: false,
          data: "Error, try again",
        });
      }
    } else {
      return NextResponse.json({
        status: false,
        data: "You must fill all field",
      });
    }
  } catch (e) {
    if (e instanceof Error)
      return NextResponse.json({ status: false, data: e.message });
  }
};
