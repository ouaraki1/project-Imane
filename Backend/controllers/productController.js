import Product from "../models/productModel.js";
import cloudinary from "../config/cloudinary.js"; // إذا كنت تستخدم Cloudinary

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const uploadToCloudinary = async (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "products" }, 
      (error, result) => {
        if (error) reject(error);
        else resolve(result.secure_url);
      }
    );
    stream.end(fileBuffer);
  });
};

export const createProduct = async (req, res) => {
  try {
    const data = { ...req.body };

    if (req.files && req.files.length > 0) {
      const imageUrls = await Promise.all(
        req.files.map(async (file) => {
          const url = await uploadToCloudinary(file.buffer);
          return url;
        })
      );
      data.images = imageUrls;
    }

    const product = await Product.create(data);
    res.json(product);
  } catch (err) {
    console.error("Erreur lors de l’ajout du produit :", err);
    res.status(500).json({ message: err.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const data = { ...req.body };

    if (req.files && req.files.length > 0) {
      const imageUrls = await Promise.all(
        req.files.map(async (file) => {
          const url = await uploadToCloudinary(file.buffer);
          return url;
        })
      );
      data.images = imageUrls;
    }

    const updated = await Product.findByIdAndUpdate(id, data, { new: true });
    res.json(updated);
  } catch (err) {
    console.error("Erreur lors de la mise à jour du produit :", err);
    res.status(500).json({ message: err.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    await Product.findByIdAndDelete(id);
    res.json({ message: "Produit supprimé" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Produit non trouvé" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const deleteProductImage = async (req, res) => {
  const { id } = req.params;
  const { image } = req.body;

  if (!image) return res.status(400).json({ message: "Image URL required" });

  try {
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Produit non trouvé" });

    product.images = product.images.filter((img) => img !== image);

    await product.save();
    res.json({ message: "Image supprimée avec succès", images: product.images });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

export const getProductsByType = async (req, res) => {
  try {
    const { type } = req.params;
    const products = await Product.find({ type });

    if (!products || products.length === 0) {
      return res.status(404).json({ message: `Aucun produit trouvé pour le type ${type}` });
    }

    res.status(200).json(products);
  } catch (error) {
    console.error("Erreur lors de la récupération des produits par type:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
