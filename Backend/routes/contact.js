import express from "express";
import { createContact, getContacts, deleteContact, toggleContactStatus } from "../controllers/contactController.js";

const router = express.Router();

router.post("/", createContact);
router.get("/", getContacts);
router.delete("/:id", deleteContact);
router.patch("/:id/status", toggleContactStatus);

export default router;
