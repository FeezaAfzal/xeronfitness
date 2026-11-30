import { GoogleGenAI } from "@google/genai";

let genAIClient: GoogleGenAI | null = null;

export const getGeminiClient = (): GoogleGenAI | null => {
  if (genAIClient) return genAIClient;

  const apiKey =
    (import.meta.env.VITE_GEMINI_API_KEY as string | undefined) ||
    (typeof process !== "undefined" && process?.env?.GEMINI_API_KEY
      ? process.env.GEMINI_API_KEY
      : "");

  if (!apiKey) {
    return null;
  }

  genAIClient = new GoogleGenAI({ apiKey });
  return genAIClient;
};
