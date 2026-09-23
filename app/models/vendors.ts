import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema(
  {
    // placeId: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: 'Place',
    //   required: true,
    // },
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    // photos: [
    //   {
    //     type: String,
    //     trim: true
    //   }
    // ],
    contact: {
      type: String,
      required: true,
      trim: true
    },
    uniqueId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

const Vendor = mongoose.models.Vendor || mongoose.model('Vendor', vendorSchema);

export default Vendor