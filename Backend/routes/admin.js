import express from "express";
import { createAdminManual, loginAdmin ,updateAdmin } from "../controllers/adminController.js";

const router = express.Router();

router.post("/create", createAdminManual); 
router.post("/login", loginAdmin);
router.put("/update/:id", updateAdmin);

export default router;