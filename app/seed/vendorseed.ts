import connectMongo from "../lib/connectMongo"
import Vendor from "../models/vendors"

const vendorSeed = [
  {
    name: "XI-RPL",
    description: "Kantin ini dikelola oleh kelas XI-RPL sebagai praktik mata pelajaran PKK/KIK",
    contact: "+6281211005944",
    uniqueId: "vd-0001",
    password: "admin123"
  },
  {
    name: "XI-SIJA",
    description: "Kantin ini dikelola oleh kelas XI-SIJA sebagai praktik mata pelajaran PKK/KIK",
    contact: "+6281211005944",
    uniqueId: "vd-0002",
    password: "admin123"
  },
  {
    name: "XI-TKJ",
    description: "Kantin ini dikelola oleh kelas XI-TKJ sebagai praktik mata pelajaran PKK/KIK",
    contact: "+6281211005944",
    uniqueId: "vd-0003",
    password: "admin123"
  },
  {
    name: "XI-DPIB",
    description: "Kantin ini dikelola oleh kelas XI-DPIB sebagai praktik mata pelajaran PKK/KIK",
    contact: "+6281211005944",
    uniqueId: "vd-0004",
    password: "admin123"
  },
  {
    name: "XI-TKP",
    description: "Kantin ini dikelola oleh kelas XI-TKP sebagai praktik mata pelajaran PKK/KIK",
    contact: "+6281211005944",
    uniqueId: "vd-0005",
    password: "admin123"
  },
  {
    name: "XI-TKR",
    description: "Kantin ini dikelola oleh kelas XI-TKR sebagai praktik mata pelajaran PKK/KIK",
    contact: "+6281211005944",
    uniqueId: "vd-0006",
    password: "admin123"
  },
  {
    name: "XI-TP",
    description: "Kantin ini dikelola oleh kelas XI-TP sebagai praktik mata pelajaran PKK/KIK",
    contact: "+6281211005944",
    uniqueId: "vd-0007",
    password: "admin123"
  },
  {
    name: "XI-DGM",
    description: "Kantin ini dikelola oleh kelas XI-DGM sebagai praktik mata pelajaran PKK/KIK",
    contact: "+6281211005944",
    uniqueId: "vd-0008",
    password: "admin123"
  },
  {
    name: "XI-TITL",
    description: "Kantin ini dikelola oleh kelas XI-TITL sebagai praktik mata pelajaran PKK/KIK",
    contact: "+6281211005944",
    uniqueId: "vd-0009",
    password: "admin123"
  }
]

export const seedVendor = async () => {
    console.log("connecting to database")

    try{

        await connectMongo()
        try{

            await Vendor.insertMany(vendorSeed)
            console.log({status:true, data:"Successfully Inserting data to collcetion"})
        }catch(e){
            if(e instanceof Error) console.log({status:false,data:e.message})                
        }
    }catch(e){
            if(e instanceof Error) console.log({status:false,data:e.message})        
    }
}

seedVendor()