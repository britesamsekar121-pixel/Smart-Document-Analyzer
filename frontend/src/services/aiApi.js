import API from "../api/api";

export const askGemini = async (question) => {
  const response = await API.post("/ai/ask", { question });
  return response.data;
};

export const generateQuestions = async (payload) => {
  const response = await API.post("/ai/generate-questions", payload);
  return response.data;
};

export const compareDocuments = async (payload) => {
  const response = await API.post("/ai/compare", payload);
  return response.data;
};
