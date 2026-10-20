"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const { default: mongoose } = require("mongoose");
var mongoose_1 = require("mongoose");
var itemSchema = new mongoose_1.default.Schema({
    vendorId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "Vendor",
        required: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    photo: {
        type: String,
        default: "",
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    description: {
        type: String,
        trim: true,
        default: "",
    },
    type: {
        type: String,
        trim: true,
        default: "",
    },
}, {
    timestamps: true,
});

itemSchema.pre('findOneAndDelete', async (next) => {
    const query = this.getQuery()

    const itemId = query._id

    const Order = mongoose.models.Order || mongoose.model("Order");
    
    await Order.deleteMany({itemId:itemId})

    next()
})

var Item = mongoose_1.default.models.Item || mongoose_1.default.model("Item", itemSchema);
exports.default = Item;
