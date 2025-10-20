import express from "express";
import multer from "multer";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductById,
  deleteProductImage,
  getProductsByType,
} from "../controllers/productController.js";

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.get("/", getProducts);
router.get("/type/:type", getProductsByType);
router.get("/:id", getProductById);
router.post("/", upload.array("images", 10), createProduct);
router.put("/:id", upload.array("images", 10), updateProduct);
router.delete("/:id", deleteProduct);
router.delete("/:id/images", deleteProductImage);

export default router;
