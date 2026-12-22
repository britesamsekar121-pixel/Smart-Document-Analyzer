import ai from "../services/aiService.js";
import Document from "../models/Document.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";
import logger from "../utils/logger.js";

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";

const runGeminiPrompt = async (prompt) => {
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
  });

  return sanitizeOutput(response.text || "");
};

// POST - Ask Gemini AI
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

    const answer = await runGeminiPrompt(question.trim());

    logger.info("Gemini response generated successfully");

    return res.status(200).json({
      success: true,
      answer,
    });
  } catch (error) {
    logger.error("Gemini error", { error: error.message });

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to generate AI response",
    });
  }
};

// POST - Generate study questions from a topic or uploaded document
export const generateQuestions = async (req, res) => {
  try {
    const { documentId, topic, count = 5, difficulty = "medium" } = req.body;

    if (!ai) {
      return res.status(503).json({
        success: false,
        message: "AI service is not configured",
      });
    }

    let sourceText = typeof topic === "string" ? topic.trim() : "";

    if (documentId) {
      const doc = await Document.findById(documentId);
      if (!doc) {
        return res.status(404).json({
          success: false,
          message: "Selected document not found",
        });
      }
      sourceText = sourceText
        ? `${doc.title}\n${doc.summary || ""}\n${sourceText}`
        : `Document title: ${doc.title}\nOriginal filename: ${doc.originalName}\nSummary: ${doc.summary || "Not provided"}`;
    }

    if (!sourceText) {
      return res.status(400).json({
        success: false,
        message: "Please select a document or enter a topic/content",
      });
    }

    const safeCount = Math.min(Math.max(Number(count) || 5, 1), 15);
    const prompt = `Generate ${safeCount} ${difficulty}-level study questions (with concise answers) based on the following material. Format clearly as numbered Q&A pairs in plain text:\n\n${sourceText}`;

    const questions = await runGeminiPrompt(prompt);

    logger.info("Study questions generated successfully", {
      count: safeCount,
      difficulty,
    });

    return res.status(200).json({
      success: true,
      questions,
    });
  } catch (error) {
    logger.error("Question generation error", { error: error.message });

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to generate questions",
    });
  }
};

// POST - Compare two documents or text snippets
export const compareDocuments = async (req, res) => {
  try {
    const { docAId, docBId, textA, textB } = req.body;

    if (!ai) {
      return res.status(503).json({
        success: false,
        message: "AI service is not configured",
      });
    }

    let contentA = typeof textA === "string" ? textA.trim() : "";
    let contentB = typeof textB === "string" ? textB.trim() : "";

    if (docAId) {
      const docA = await Document.findById(docAId);
      if (!docA) {
        return res.status(404).json({
          success: false,
          message: "First document not found",
        });
      }
      contentA = contentA
        ? `Document A (${docA.title}):\n${docA.summary || ""}\n${contentA}`
        : `Document A: ${docA.title} (${docA.originalName}, ${docA.size} bytes)\nSummary: ${docA.summary || "Not provided"}`;
    }

    if (docBId) {
      const docB = await Document.findById(docBId);
      if (!docB) {
        return res.status(404).json({
          success: false,
          message: "Second document not found",
        });
      }
      contentB = contentB
        ? `Document B (${docB.title}):\n${docB.summary || ""}\n${contentB}`
        : `Document B: ${docB.title} (${docB.originalName}, ${docB.size} bytes)\nSummary: ${docB.summary || "Not provided"}`;
    }

    if (!contentA || !contentB) {
      return res.status(400).json({
        success: false,
        message: "Please provide both documents or text snippets to compare",
      });
    }

    const prompt = `Compare the following two documents/texts. Clearly list: 1) Key Similarities, 2) Key Differences, and 3) Short Summary in plain text.\n\n--- FIRST ---\n${contentA}\n\n--- SECOND ---\n${contentB}`;

    const comparison = await runGeminiPrompt(prompt);

    logger.info("Document comparison generated successfully");

    return res.status(200).json({
      success: true,
      comparison,
    });
  } catch (error) {
    logger.error("Document comparison error", { error: error.message });

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to compare documents",
    });
  }
};
