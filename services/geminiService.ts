
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getServiceRecommendation = async (userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is looking for a home service with the following request: "${userInput}". 
      Based on our categories (Cleaning, AC Service, Packers & Movers, Handyman, Pest Control), suggest which service is best.
      Explain why in 2 short sentences.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedCategory: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            estimatedUrgency: { type: Type.STRING, description: 'High, Medium, or Low' }
          },
          required: ["suggestedCategory", "reasoning", "estimatedUrgency"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const generateTechnicianSummary = async (reviews: string[]) => {
  if (reviews.length === 0) return "No reviews available yet.";
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Summarize these customer reviews into a single punchy trust-building sentence for a technician profile: ${reviews.join(' | ')}`,
    });
    return response.text;
  } catch (error) {
    return "Consistently high ratings from local customers.";
  }
};
