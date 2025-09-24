// backend/models/Property.js
import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    location: { type: String, required: true },
    images: [{ type: String }],
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // NEW
  },
  { timestamps: true }
);

const Property = mongoose.model("Property", propertySchema);
export default Property;
