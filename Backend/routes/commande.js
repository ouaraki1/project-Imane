    import express from "express";
    import { addCommande, getAllCommandes, deleteCommande, toggleCommandeStatus } from "../controllers/commandeController.js";

    const router = express.Router();

    router.post("/", addCommande);
    router.get("/", getAllCommandes);
    router.delete("/:id", deleteCommande);
    router.patch("/:id/status", toggleCommandeStatus);

    export default router;
