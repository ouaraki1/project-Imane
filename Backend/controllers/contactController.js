import Contact from "../models/contactModel.js";

export const  createContact = async (req, res) => {
  try {
    const { nom, email, telephone, sujet, message } = req.body;
    const newContact = new Contact({ nom, email, telephone, sujet, message });
    await newContact.save();
    res.status(201).json(newContact);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const deleteContact = async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Contact supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression", error });
  }
};

export const toggleContactStatus = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ message: "Contact non trouvé" });

    contact.status = contact.status === "pending" ? "done" : "pending";
    await contact.save();

    res.status(200).json(contact);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors du changement de statut", error });
  }
};
