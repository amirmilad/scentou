
import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

export const getPerfumeRecommendation = async (
  query: string,
  language: Language
): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;

    if (!apiKey) {
      console.error("Gemini API Error: process.env.API_KEY is missing or empty.");
      console.warn("If you are on Vercel, ensure the Environment Variable 'API_KEY' is set in your Project Settings.");
      return language === 'ar' 
        ? "عذراً، خدمة التوصيات غير متاحة حالياً بسبب إعدادات النظام." 
        : "Sorry, the recommendation service is currently unavailable due to system configuration.";
    }

    // Initialize the client
    const ai = new GoogleGenAI({ apiKey: apiKey });
    
    const langInstruction = language === 'ar' ? "Reply in Arabic." : "Reply in English.";
    
    const prompt = `
      You are a world-class luxury perfume sommelier for a high-end boutique called ScenToU.
      User Query: "${query}"
      
      Task: Provide a sophisticated, short recommendation (max 100 words). 
      Suggest olfactory notes that match the user's mood/description. 
      Maintain a poetic, luxurious tone.
      ${langInstruction}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || (language === 'ar' ? "عذراً، لا يمكنني تقديم توصية الآن." : "Sorry, I cannot provide a recommendation right now.");
  } catch (error: any) {
    console.error("Gemini API Connection Error:", error);
    if (error.message?.includes('403') || error.message?.includes('401')) {
        console.warn("Check your API Key restrictions in Google AI Studio.");
    }
    return language === 'ar' 
      ? "حدث خطأ أثناء الاتصال بالخبير الذكي. يرجى المحاولة لاحقاً." 
      : "An error occurred while consulting the AI expert. Please try again later.";
  }
};
