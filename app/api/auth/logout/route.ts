import { cookies } from "next/headers";
import { NextResponse } from "next/server";
export const POST = async () => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (token) {
      const response = NextResponse.json({ status: true });
      response.cookies.delete({ name: "token" });

      return response;
    }
  } catch {
    return NextResponse.json({ status: false });
  }
};
