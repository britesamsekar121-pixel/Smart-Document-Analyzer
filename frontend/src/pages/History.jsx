import { useEffect, useState } from "react";
import { Clock, FileText, ExternalLink } from "lucide-react";
import { getDocuments } from "../services/documentApi";

const formatSize = (bytes = 0) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const History = () => {
  const [documents, setDocuments] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getDocuments()
      .then((data) => {
        if (isMounted) setDocuments(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (isMounted) {
          setError(
            err.response?.data?.message || "Unable to load activity history."
          );
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Document History</h1>
        <p className="mt-2 text-gray-500">
          Timeline of your uploaded documents and recent activity.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {isLoading ? (
        <p className="text-sm text-gray-500">Loading history...</p>
      ) : documents.length === 0 ? (
        <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
          No document activity yet.
        </div>
      ) : (
        <div className="space-y-3">
          {documents.map((doc) => (
            <div
              key={doc._id}
              className="flex items-center justify-between rounded-xl border bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                  <FileText size={20} />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">
                    Uploaded {doc.title || doc.originalName}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                    <Clock size={14} />
                    {doc.createdAt
                      ? new Date(doc.createdAt).toLocaleString()
                      : "Unknown time"}{" "}
                    · {formatSize(doc.size)}
                  </p>
                </div>
              </div>

              {doc.fileUrl && (
                <a
                  href={doc.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
                >
                  Open
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
