'use server'
import { GoogleGenAI } from "@google/genai";

// Explicitly pass your custom env variable if it's named GOOGLE_AI_STUDIO
const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_AI_STUDIO });

export const sendMessage = async (message) => {
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-lite", // You can choose the appropriate model
    contents: message, // <-- Pass the actual user message here
  });

  return response.text;
}