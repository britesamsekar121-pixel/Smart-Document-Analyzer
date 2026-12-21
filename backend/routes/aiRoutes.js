import express from "express";
import { askGemini } from "../controllers/aiController.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";

const router = express.Router();

router.post("/ask", aiRateLimiter, askGemini);

export default router;
