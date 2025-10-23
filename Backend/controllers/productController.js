import Product from "../models/productModel.js";
import cloudinary from "../config/cloudinary.js";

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

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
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
    const productId = req.params.id;
    const { oldImages } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Produit introuvable" });

    const keptImages = typeof oldImages === "string" ? [oldImages] : oldImages || [];

    const imagesToDelete = product.images.filter((img) => !keptImages.includes(img));

    for (const url of imagesToDelete) {
      const parts = url.split("/");
      const filename = parts[parts.length - 1].split(".")[0]; 
      const publicId = `products/${filename}`;
      try {
        await cloudinary.uploader.destroy(publicId);
      } catch (error) {
        console.error("Erreur suppression Cloudinary :", error);
      }
    }

    let updatedImages = [...keptImages];

    if (req.files && req.files.length > 0) {
      const newUrls = await Promise.all(
        req.files.map(async (file) => {
          const url = await uploadToCloudinary(file.buffer);
          return url;
        })
      );
      updatedImages.push(...newUrls);
    }
    Object.keys(req.body).forEach((key) => {
      if (key !== "oldImages") product[key] = req.body[key];
    });

    product.images = updatedImages;

    await product.save();
    res.json({ message: "Produit mis à jour avec succès", product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur lors de la mise à jour" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Produit introuvable" });

    for (const url of product.images) {
      const parts = url.split("/");
      const filename = parts[parts.length - 1].split(".")[0];
      const publicId = `products/${filename}`;
      try {
        await cloudinary.uploader.destroy(publicId);
      } catch (error) {
        console.error("Erreur suppression Cloudinary :", error);
      }
    }

    await Product.findByIdAndDelete(id);
    res.json({ message: "Produit et images supprimés avec succès" });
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

    const parts = image.split("/");
    const filename = parts[parts.length - 1].split(".")[0];
    const publicId = `products/${filename}`;
    await cloudinary.uploader.destroy(publicId);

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
