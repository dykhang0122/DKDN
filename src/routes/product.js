import { Router } from "express";
import { createProduct, getAllProducts } from "../controllers/product.js";

const router = Router();

router.post("/", createProduct);   // POST /api/products
router.get("/", getAllProducts);   // GET /api/products

export default router;
