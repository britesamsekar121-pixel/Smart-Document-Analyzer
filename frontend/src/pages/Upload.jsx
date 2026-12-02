import { useState } from "react";
import { UploadCloud, FileText, X, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Upload = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Please select a PDF file.");
      setSelectedFile(null);
      return;
    }

    setError("");
    setSelectedFile(file);
  };

  // Remove selected file
  const handleRemoveFile = () => {
    setSelectedFile(null);
    setError("");
  };

  // Format file size
  const formatFileSize = (size) => {
    if (size < 1024) {
      return `${size} Bytes`;
    }

    if (size < 1024 * 1024) {
      return `${(size / 1024).toFixed(2)} KB`;
    }

    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Upload button handler
  const handleUpload = () => {
    if (!selectedFile) {
      setError("Please select a PDF file first.");
      return;
    }

    alert("PDF selected successfully! Backend upload will be added later.");
  };

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Upload Document
        </h1>

        <p className="mt-2 text-gray-500">
          Upload a PDF document to analyze and extract useful information.
        </p>
      </div>

      {/* Upload Area */}
      <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white p-10 text-center transition hover:border-blue-500">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
          <UploadCloud className="h-8 w-8 text-blue-600" />
        </div>

        <h2 className="mt-5 text-xl font-semibold text-gray-800">
          Choose a PDF document
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Select a PDF file from your computer.
        </p>

        <label className="mt-6 inline-block cursor-pointer">
          <span className="inline-flex items-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700">
            Browse Files
          </span>

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        <p className="mt-4 text-xs text-gray-400">
          Supported format: PDF
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Selected File */}
      {selectedFile && (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
                <FileText className="h-6 w-6 text-red-600" />
              </div>

              <div>
                <h3 className="font-medium text-gray-800">
                  {selectedFile.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {formatFileSize(selectedFile.size)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRemoveFile}
              className="rounded-md p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
              aria-label="Remove selected file"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-green-600">
            <CheckCircle className="h-4 w-4" />
            PDF file selected
          </div>
        </div>
      )}

      {/* Upload Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleUpload}
          disabled={!selectedFile}
          className="bg-blue-600 px-6 hover:bg-blue-700"
        >
          <UploadCloud className="mr-2 h-4 w-4" />
          Upload Document
        </Button>
      </div>
    </div>
  );
};

export default Upload;