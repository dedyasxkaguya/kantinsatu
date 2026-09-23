"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
var Item = mongoose_1.default.models.Item || mongoose_1.default.model("Item", itemSchema);
exports.default = Item;
