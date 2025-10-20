import Admin from "../models/adminModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(404).json({ message: "Admin introuvable" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Mot de passe incorrect" });

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ token, admin });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createAdminManual = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exist = await Admin.findOne({});
    if (exist) return res.status(403).json({ message: "Admin existe déjà, création interdite" });

    const hash = await bcrypt.hash(password, 10);
    const newAdmin = await Admin.create({ name, email, password: hash });
    res.json(newAdmin);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
