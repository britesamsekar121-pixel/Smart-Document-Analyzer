import ai from "../services/aiService.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";
import logger from "../utils/logger.js";

export const askGemini = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question || typeof question !== "string" || question.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid question",
      });
    }

    if (!ai) {
      return res.status(503).json({
        success: false,
        message: "AI service is not configured",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: question.trim(),
    });

    const answer = sanitizeOutput(response.text || "");

    logger.info("Gemini response generated successfully");

    return res.status(200).json({
      success: true,
      answer,
    });
  } catch (error) {
    logger.error("Gemini error", { error: error.message });

    return res.status(500).json({
      success: false,
      message: "Unable to generate AI response",
    });
  }
};
