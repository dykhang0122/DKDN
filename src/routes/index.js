import { Router } from "express";
import productRouter from "./product.js";   // đảm bảo có file product.js
import authRouter from "./auth.js";         // đảm bảo có file auth.js

const router = Router();

router.use("/products", productRouter);
router.use("/auth", authRouter);

export default router;
