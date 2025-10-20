import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, required: true },
  telephone: { type: String, required: true },
  sujet: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ["pending", "done"], default: "pending" }

}, { timestamps: true });

const Contact = mongoose.model("Contact", contactSchema);
export default Contact;
