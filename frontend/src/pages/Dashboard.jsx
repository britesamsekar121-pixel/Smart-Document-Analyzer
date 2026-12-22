import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Files,
  FileCheck,
  Clock,
  Upload,
  Search,
  MessageSquareText,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { getDocuments } from "../services/documentApi";

const formatSize = (bytes = 0) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const formatDate = (dateValue) => {
  if (!dateValue) return "Recently";
  return new Date(dateValue).toLocaleDateString();
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getDocuments()
      .then((data) => {
        if (isMounted) setDocuments(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (isMounted) setDocuments([]);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const totalBytes = documents.reduce((sum, doc) => sum + (doc.size || 0), 0);
  const cloudCount = documents.filter((doc) => Boolean(doc.fileUrl)).length;
  const recentWeekCount = documents.filter((doc) => {
    if (!doc.createdAt) return false;
    return Date.now() - new Date(doc.createdAt).getTime() <= 7 * 86400000;
  }).length;

  const statistics = [
    {
      title: "Total Documents",
      value: isLoading ? "..." : String(documents.length),
      description: "Documents uploaded",
      icon: Files,
    },
    {
      title: "Storage Used",
      value: isLoading ? "..." : formatSize(totalBytes),
      description: "Total PDF size",
      icon: FileText,
    },
    {
      title: "Cloud Synced",
      value: isLoading ? "..." : String(cloudCount),
      description: "Stored in Cloudinary",
      icon: FileCheck,
    },
    {
      title: "Recent Activity",
      value: isLoading ? "..." : String(recentWeekCount),
      description: "Uploads this week",
      icon: Clock,
    },
  ];

  const recentDocuments = documents.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-500">
            Welcome back! Manage and analyze your documents.
          </p>
        </div>

        <Button
          onClick={() => navigate("/upload")}
          className="gap-2 bg-blue-600 hover:bg-blue-700"
        >
          <Upload size={18} />
          Upload Document
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-xl border bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">
                  {item.title}
                </p>
                <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                  <Icon size={22} />
                </div>
              </div>
              <h2 className="mt-5 text-3xl font-bold text-gray-900">
                {item.value}
              </h2>
              <p className="mt-2 text-sm text-gray-500">{item.description}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <section>
        <h2 className="mb-4 text-xl font-semibold text-gray-900">
          Quick Actions
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          <button
            type="button"
            onClick={() => navigate("/upload")}
            className="flex items-center gap-4 rounded-xl border bg-white p-5 text-left transition hover:border-blue-300 hover:shadow-sm"
          >
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <Upload size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Upload PDF</h3>
              <p className="mt-1 text-sm text-gray-500">Add a new document</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate("/documents")}
            className="flex items-center gap-4 rounded-xl border bg-white p-5 text-left transition hover:border-blue-300 hover:shadow-sm"
          >
            <div className="rounded-lg bg-green-50 p-3 text-green-600">
              <Search size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">My Documents</h3>
              <p className="mt-1 text-sm text-gray-500">
                Browse uploaded files
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate("/assistant")}
            className="flex items-center gap-4 rounded-xl border bg-white p-5 text-left transition hover:border-blue-300 hover:shadow-sm"
          >
            <div className="rounded-lg bg-purple-50 p-3 text-purple-600">
              <MessageSquareText size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Ask a Question</h3>
              <p className="mt-1 text-sm text-gray-500">
                Query with Gemini AI
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Recent Documents */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            Recent Documents
          </h2>
          <Button variant="outline" onClick={() => navigate("/documents")}>
            View All
          </Button>
        </div>

        <div className="overflow-hidden rounded-xl border bg-white">
          {isLoading ? (
            <p className="p-6 text-sm text-gray-500">Loading documents...</p>
          ) : recentDocuments.length === 0 ? (
            <p className="p-6 text-sm text-gray-500">
              No documents uploaded yet. Upload your first PDF to get started.
            </p>
          ) : (
            recentDocuments.map((doc) => (
              <div
                key={doc._id}
                className="flex items-center justify-between border-b p-5 last:border-b-0 hover:bg-gray-50"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-lg bg-red-50 p-3 text-red-600">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {doc.title || doc.originalName}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      PDF Document · {formatSize(doc.size)}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">
                  {formatDate(doc.createdAt)}
                </p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
