import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

export const getPerfumeRecommendation = async (
  query: string,
  language: Language
): Promise<string> => {
  try {
    // Initialize the client inside the function to prevent app crash on load if process.env is missing
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    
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
  } catch (error) {
    console.error("Gemini API Error:", error);
    return language === 'ar' 
      ? "حدث خطأ أثناء الاتصال بالخبير الذكي. يرجى المحاولة لاحقاً." 
      : "An error occurred while consulting the AI expert. Please try again later.";
  }
};