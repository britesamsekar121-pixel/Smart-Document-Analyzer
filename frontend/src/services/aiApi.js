import API from "../api/api";

export const askGemini = async (question) => {
  const response = await API.post("/ai/ask", { question });
  return response.data;
};
