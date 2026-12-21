import { useState } from "react";
import { Send } from "lucide-react";
import { askGemini } from "../services/aiApi";
import { Button } from "@/components/ui/button";

const KnowledgeAssistant = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async (event) => {
    event.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    setError("");
    setAnswer("");

    try {
      const data = await askGemini(question.trim());
      setAnswer(data.answer || "No answer received.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to get AI response right now."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Knowledge Assistant</h1>
        <p className="mt-2 text-gray-500">
          Ask questions powered by Gemini AI.
        </p>
      </div>

      <form
        onSubmit={handleAsk}
        className="space-y-4 rounded-xl border bg-white p-6 shadow-sm"
      >
        <textarea
          rows={4}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question about your documents or study material..."
          className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-blue-500 focus:outline-none"
        />

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={isLoading || !question.trim()}
            className="gap-2 bg-blue-600 hover:bg-blue-700"
          >
            <Send size={16} />
            {isLoading ? "Thinking..." : "Ask AI"}
          </Button>
        </div>
      </form>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {answer && (
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-lg font-semibold text-gray-900">Answer</h2>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-700">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
};

export default KnowledgeAssistant;
