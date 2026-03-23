import express from "express";
import { addFood, listFood } from "../controllers/foodController.js";

const router = express.Router();

router.post("/add", addFood);
router.get("/list", listFood);

export default router;