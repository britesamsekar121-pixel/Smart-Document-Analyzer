import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { getDocuments } from "../services/documentApi";
import { generateQuestions } from "../services/aiApi";
import { Button } from "@/components/ui/button";

const QuestionGenerator = () => {
  const [documents, setDocuments] = useState([]);
  const [documentId, setDocumentId] = useState("");
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [count, setCount] = useState(5);
  const [questions, setQuestions] = useState("");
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

  const handleGenerate = async (event) => {
    event.preventDefault();
    if (!documentId && !topic.trim()) {
      setError("Please select a document or enter a topic/notes.");
      return;
    }

    setIsLoading(true);
    setError("");
    setQuestions("");

    try {
      const data = await generateQuestions({
        documentId: documentId || undefined,
        topic: topic.trim() || undefined,
        difficulty,
        count: Number(count),
      });
      setQuestions(data.questions || "No questions generated.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to generate questions right now."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Question Generator</h1>
        <p className="mt-2 text-gray-500">
          Generate study questions and answers from your documents or any topic.
        </p>
      </div>

      <form
        onSubmit={handleGenerate}
        className="space-y-4 rounded-xl border bg-white p-6 shadow-sm"
      >
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Select Document (optional)
            </label>
            <select
              value={documentId}
              onChange={(e) => setDocumentId(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="">-- Choose a document --</option>
              {documents.map((doc) => (
                <option key={doc._id} value={doc._id}>
                  {doc.title || doc.originalName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Difficulty
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Number of Questions
            </label>
            <input
              type="number"
              min={1}
              max={15}
              value={count}
              onChange={(e) => setCount(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Topic or Pasted Notes
          </label>
          <textarea
            rows={4}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Paste notes or type a topic (e.g., DBMS Normalization, Operating Systems Deadlocks)..."
            className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={isLoading}
            className="gap-2 bg-blue-600 hover:bg-blue-700"
          >
            <Sparkles size={16} />
            {isLoading ? "Generating..." : "Generate Questions"}
          </Button>
        </div>
      </form>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {questions && (
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold text-gray-900">
            Generated Questions
          </h2>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-700">
            {questions}
          </p>
        </div>
      )}
    </div>
  );
};

export default QuestionGenerator;
