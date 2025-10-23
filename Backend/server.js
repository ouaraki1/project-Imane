import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

import adminRoutes from "./routes/admin.js";
import productRoutes from "./routes/product.js";
import commandeRoutes from "./routes/commande.js";
import contactRoutes from "./routes/contact.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/admin", adminRoutes);
app.use("/api/products", productRoutes);
app.use("/api/commandes", commandeRoutes);
app.use("/api/contacts", contactRoutes);


  mongoose.connect(process.env.MONGO_URI, {
})
.then(() => console.log('Connecté à MongoDB Atlas'))
.catch(err => console.error('Erreur de connexion :', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));