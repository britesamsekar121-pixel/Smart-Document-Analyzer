import path from "path";
import multer from "multer";

// Store files in memory so they can be streamed to Cloudinary
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedFileTypes = [".pdf"];
  const allowedMimeTypes = ["application/pdf"];
  const ext = path.extname(file.originalname).toLowerCase();

  if (
    allowedFileTypes.includes(ext) &&
    allowedMimeTypes.includes(file.mimetype)
  ) {
    cb(null, true);
  } else {
    const error = new Error("Only PDF files are allowed!");
    error.statusCode = 400;
    cb(error, false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB
  },
});

export default upload;
