import mongoose, { Model } from "mongoose";

export interface IItem extends Document {
  vendorId?: mongoose.Types.ObjectId;
  name: string;
  photo: string;
  price: number;
  description: string;
  type: string;
}

const itemSchema = new mongoose.Schema<IItem>(
  {
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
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
      enum: ["Makanan", "Snack", "Minuman", "Lainnya"],
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

const Item: Model<IItem> =
  (mongoose.models.Item as Model<IItem>) ||
  mongoose.model<IItem>("Item", itemSchema);

export default Item;
