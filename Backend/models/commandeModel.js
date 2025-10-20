import mongoose from "mongoose";

const commandeSchema = new mongoose.Schema(
  {
    client: { type: String, required: true },
    product: { type: String, required: true },
    Email: { type: String, required: true },
    Telephone: { type: String, required: true },
    But: { type: String, required: true },
    Message: { type: String },
    status: { type: String, enum: ["pending", "done"], default: "pending" }
  },
  { timestamps: true }
);

export default mongoose.model("Commande", commandeSchema);
