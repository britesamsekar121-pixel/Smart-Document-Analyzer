import Document from "../models/Document.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";
import logger from "../utils/logger.js";

// GET all documents
export const getDocuments = async (req, res, next) => {
  try {
    const documents = await Document.find().sort({ createdAt: -1 });

    logger.info("All documents fetched successfully", {
      count: documents.length,
    });

    return res.status(200).json(documents);
  } catch (err) {
    logger.error("Error fetching documents", { error: err.message });
    next(err);
  }
};

// POST - Upload document
export const uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file.",
      });
    }

    let fileUrl = "";
    let filePublicId = "";

    const hasCloudinary =
      process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET;

    if (hasCloudinary) {
      const result = await uploadToCloudinary(req.file.buffer, {
        folder: "smart-documents",
        resource_type: "raw",
      });

      fileUrl = result.secure_url;
      filePublicId = result.public_id;
    }

    const document = await Document.create({
      title: req.body.title || req.file.originalname,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      fileUrl,
      filePublicId,
      uploadedBy: req.user?.id,
    });

    logger.info("Document uploaded successfully", {
      documentId: document._id,
    });

    return res.status(201).json({
      success: true,
      message: "PDF uploaded successfully!",
      document,
    });
  } catch (err) {
    logger.error("Error uploading document", { error: err.message });
    next(err);
  }
};

// GET single document
export const getDocument = async (req, res, next) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document) {
      logger.warn("Document not found", { documentId: req.params.id });
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    logger.info("Document fetched successfully", {
      documentId: document._id,
    });

    return res.status(200).json(document);
  } catch (err) {
    logger.error("Error fetching document", { error: err.message });
    next(err);
  }
};

// PUT - Update document
export const updateDocument = async (req, res, next) => {
  try {
    const updates = {};
    if (req.body.title) updates.title = req.body.title;
    if (req.body.summary !== undefined) updates.summary = req.body.summary;

    const document = await Document.findByIdAndUpdate(
      req.params.id,
      updates,
      { runValidators: true, returnDocument: "after" }
    );

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    logger.info("Document updated successfully", {
      documentId: document._id,
    });

    return res.status(200).json(document);
  } catch (err) {
    logger.error("Error updating document", { error: err.message });
    next(err);
  }
};

// DELETE - Delete document
export const deleteDocument = async (req, res, next) => {
  try {
    const document = await Document.findByIdAndDelete(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    logger.info("Document deleted successfully", {
      documentId: document._id,
    });

    return res.status(200).json({
      success: true,
      message: "Deleted successfully",
    });
  } catch (err) {
    logger.error("Error deleting document", { error: err.message });
    next(err);
  }
};
