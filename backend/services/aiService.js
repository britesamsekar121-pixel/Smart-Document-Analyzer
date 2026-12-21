import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const apiKey =
  process.env.GEMINI_API_KEY ||
  process.env.API_KEY ||
  process.env["API key"];

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export default ai;
