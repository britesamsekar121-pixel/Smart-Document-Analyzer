import express from "express";
import {
  askGemini,
  generateQuestions,
  compareDocuments,
} from "../controllers/aiController.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";

const router = express.Router();

router.post("/ask", aiRateLimiter, askGemini);
router.post("/generate-questions", aiRateLimiter, generateQuestions);
router.post("/compare", aiRateLimiter, compareDocuments);

export default router;
