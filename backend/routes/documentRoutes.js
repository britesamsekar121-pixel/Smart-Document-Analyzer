import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import authMiddleware from "../middleware/authMiddleware.js";
import validateSchema from "../middleware/validateSchema.js";
import {
  getDocuments,
  uploadDocument,
  getDocument,
  updateDocument,
  deleteDocument,
} from "../controllers/documentController.js";

const router = express.Router();

// Document CRUD routes
router.get("/", authMiddleware, getDocuments);
router.post(
  "/upload",
  authMiddleware,
  upload.single("document"),
  validateSchema,
  uploadDocument
);
router.get("/:id", authMiddleware, getDocument);
router.put("/:id", authMiddleware, validateSchema, updateDocument);
router.delete("/:id", authMiddleware, deleteDocument);

export default router;
