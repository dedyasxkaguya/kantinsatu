import mongoose from "mongoose";


const DetailSchema = new mongoose.Schema({
    className : {
        type:String,
        required:true,
    },
    contact: {
        type:String,
        required:true,
    }
})

const Detail = mongoose.models.Detail || mongoose.model("Detail",DetailSchema)

export default Detail