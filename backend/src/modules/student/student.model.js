import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    phone: String,
    address: String,
  },
  { timestamps: true },
);

export default mongoose.model("Student", studentSchema);
