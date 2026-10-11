import { sendWhatsAppMessage } from "@/app/lib/whatsapp";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await sendWhatsAppMessage({
      phones: ["6281211005944"], // nomor tujuan tes
      message: `https://temooin.vercel.app \n\nHalo Temooers!\nIni adalah pesan testing dari sistem TEMOO. Really nice to meet you!\n\nSistem Chat telah berjalan !!!`,
    });
    return NextResponse.json({
      success: true,
      message: "Pesan berhasil dikirim!",
    });
  } catch (error) {
    if (error instanceof Error)
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 },
      );
  }
}
