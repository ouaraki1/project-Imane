import express from "express";
import { createAdminManual, loginAdmin } from "../controllers/adminController.js";

const router = express.Router();

router.post("/create", createAdminManual); // فقط مرة واحدة
router.post("/login", loginAdmin);

export default router;
