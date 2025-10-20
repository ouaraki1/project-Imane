import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ["borne", "tomete", "greate"], required: true },
  taille: String,
  poids: String,
  stock: Number,
  luminoste: String,
  description_principal: String,
  description_secondaire: String,
  images: [String] 
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
