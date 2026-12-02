import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import documentRoutes from "./routes/documentRoutes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/documents", documentRoutes);

// Test API
app.get("/", (req, res) => {
  res.json({
    message: "Smart Document Analyzer Backend is running",
  });
});

// Error handling
app.use((error, req, res, next) => {
  res.status(400).json({
    success: false,
    message: error.message || "Something went wrong.",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});