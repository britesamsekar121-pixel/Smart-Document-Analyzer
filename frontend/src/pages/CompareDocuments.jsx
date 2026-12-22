import { useEffect, useState } from "react";
import { GitCompare } from "lucide-react";
import { getDocuments } from "../services/documentApi";
import { compareDocuments } from "../services/aiApi";
import { Button } from "@/components/ui/button";

const CompareDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [docAId, setDocAId] = useState("");
  const [docBId, setDocBId] = useState("");
  const [textA, setTextA] = useState("");
  const [textB, setTextB] = useState("");
  const [comparison, setComparison] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    getDocuments()
      .then((data) => {
        if (isMounted) setDocuments(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (isMounted) setDocuments([]);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleCompare = async (event) => {
    event.preventDefault();
    if ((!docAId && !textA.trim()) || (!docBId && !textB.trim())) {
      setError("Please select or enter content for both sides to compare.");
      return;
    }

    setIsLoading(true);
    setError("");
    setComparison("");

    try {
      const data = await compareDocuments({
        docAId: docAId || undefined,
        docBId: docBId || undefined,
        textA: textA.trim() || undefined,
        textB: textB.trim() || undefined,
      });
      setComparison(data.comparison || "No comparison generated.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to compare documents right now."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Compare Documents</h1>
        <p className="mt-2 text-gray-500">
          Compare two documents or pasted text snippets using Gemini AI.
        </p>
      </div>

      <form
        onSubmit={handleCompare}
        className="space-y-5 rounded-xl border bg-white p-6 shadow-sm"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              First Document (optional)
            </label>
            <select
              value={docAId}
              onChange={(e) => setDocAId(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="">-- Choose Document A --</option>
              {documents.map((doc) => (
                <option key={doc._id} value={doc._id}>
                  {doc.title || doc.originalName}
                </option>
              ))}
            </select>
            <textarea
              rows={5}
              value={textA}
              onChange={(e) => setTextA(e.target.value)}
              placeholder="Or paste text / notes for Document A..."
              className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              Second Document (optional)
            </label>
            <select
              value={docBId}
              onChange={(e) => setDocBId(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="">-- Choose Document B --</option>
              {documents.map((doc) => (
                <option key={doc._id} value={doc._id}>
                  {doc.title || doc.originalName}
                </option>
              ))}
            </select>
            <textarea
              rows={5}
              value={textB}
              onChange={(e) => setTextB(e.target.value)}
              placeholder="Or paste text / notes for Document B..."
              className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={isLoading}
            className="gap-2 bg-blue-600 hover:bg-blue-700"
          >
            <GitCompare size={16} />
            {isLoading ? "Comparing..." : "Compare Now"}
          </Button>
        </div>
      </form>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {comparison && (
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold text-gray-900">
            Comparison Result
          </h2>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-700">
            {comparison}
          </p>
        </div>
      )}
    </div>
  );
};

export default CompareDocuments;
