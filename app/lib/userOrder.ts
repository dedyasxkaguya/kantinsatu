import axios from "axios";
import { OrderInterface } from "./order";
import { UserInterface } from "./user";

export interface userOrderInterface{
    userId: UserInterface;
    orderId: OrderInterface;
}

export const addUserOrder = async (userId: string, orderId: string) => {
    try {
        console.log("First step")
        const res = await axios.post("/api/order/user", {
            userId: userId,
            orderId: orderId
        })
        if(res.data){
            console.log("Berhasil")
            return true
        }else{
            console.log("Hampir berhasil")
            return false
        }
    }catch{
        return false
    }
}