import express from "express";
const router = express.Router();
import authRoutes from "../api/userAuth/userAuthRoutes.js";

router.use("/auth", authRoutes);

export default router;
