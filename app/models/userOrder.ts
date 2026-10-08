import mongoose from "mongoose";

const userOrderSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    orderId:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "Order"
    }
})

const UserOrder = mongoose.models.UserOrder || mongoose.model("UserOrder", userOrderSchema);

export default UserOrder;