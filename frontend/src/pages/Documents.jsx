import { useEffect, useState } from "react";
import { FileText, Trash2, ExternalLink } from "lucide-react";
import { getDocuments, deleteDocument } from "../services/documentApi";

const Documents = () => {
  const [documents, setDocuments] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const loadDocuments = async () => {
    setIsLoading(true);
    setError("");
    try {
      const data = await getDocuments();
      setDocuments(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load documents right now."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteDocument(id);
      setDocuments((prev) => prev.filter((doc) => doc._id !== id));
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete document."
      );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Documents</h1>
        <p className="mt-2 text-gray-500">
          Your uploaded documents will appear here.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {isLoading ? (
        <p className="text-sm text-gray-500">Loading documents...</p>
      ) : documents.length === 0 ? (
        <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
          No documents uploaded yet.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border bg-white">
          {documents.map((doc) => (
            <div
              key={doc._id}
              className="flex items-center justify-between border-b p-5 last:border-b-0 hover:bg-gray-50"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-red-50 p-3 text-red-600">
                  <FileText size={22} />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">
                    {doc.title || doc.originalName}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {doc.originalName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {doc.fileUrl && (
                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md p-2 text-blue-600 hover:bg-blue-50"
                    aria-label="Open document"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => handleDelete(doc._id)}
                  className="rounded-md p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                  aria-label="Delete document"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Documents;
