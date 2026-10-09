import Vendor from "@/app/models/vendors"
import { NextResponse } from "next/server"

export const GET = async () => {
    try{
        const vendors = await Vendor.find({}, "_id uniqueId createdAt")

        return NextResponse.json({status:true, data:vendors})
    }catch(e){
        if(e instanceof Error) return NextResponse.json({status:false, data:e.message})
        else return NextResponse.json({status:false, data:e})
    }
}