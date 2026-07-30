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


export const generateTourResponse = async({city,country}) => {
  const prompt = `Create a detailed travel tour for ${city}, ${country}. Include:
1. A brief introduction to the city
2. 3-5 key attractions to visit
3. Best local food to try
4. Practical travel tips
5. Recommended duration of stay

Format the response in a clear, engaging way suitable for travelers.`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-lite",
    contents: prompt,
  });

  return response.text;
}