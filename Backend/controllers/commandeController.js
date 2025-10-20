import Commande from "../models/commandeModel.js";

export const addCommande = async (req, res) => {
  try {
    const newCommande = new Commande(req.body);
    await newCommande.save();
    res.status(201).json({ message: "Commande ajoutée avec succès", commande: newCommande });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de l'ajout", error });
  }
};

export const getAllCommandes = async (req, res) => {
  try {
    const commandes = await Commande.find().sort({ createdAt: -1 });
    res.status(200).json(commandes);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors du chargement", error });
  }
};


export const deleteCommande = async (req, res) => {
  try {
    await Commande.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Commande supprimée avec succès" });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression", error });
  }
};

export const toggleCommandeStatus = async (req, res) => {
  try {
    const commande = await Commande.findById(req.params.id);
    if (!commande) return res.status(404).json({ message: "Commande non trouvée" });

    commande.status = commande.status === "pending" ? "done" : "pending";
    await commande.save();

    res.status(200).json(commande);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors du changement de statut", error });
  }
};
