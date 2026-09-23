import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema(
  {
    nis: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    nisn: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    gender: {
      type: String,
      enum: ['L', 'P'],
      required: true
    },
    class: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Student = mongoose.models.Student || mongoose.model('Student', studentSchema);

export default Student