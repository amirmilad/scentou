
import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

export const getPerfumeRecommendation = async (
  query: string,
  language: Language
): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;

    // Check for API key presence
    if (!apiKey || apiKey.trim() === '') {
      // Log for the developer
      console.error("CRITICAL ERROR: process.env.API_KEY is missing.");
      console.warn("To fix this on Vercel: Go to Settings > Environment Variables > Add 'API_KEY'. Redeploy is required.");
      
      // Return a polite 'busy' message to the user instead of a system error
      return language === 'ar' 
        ? "خبير العطور مشغول حالياً مع عملاء آخرين. يرجى المحاولة مرة أخرى لاحقاً." 
        : "The Sommelier is currently attending to other guests. Please try again in a few moments.";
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

    return response.text || (language === 'ar' ? "عذراً، لم أتمكن من تكوين إجابة دقيقة حالياً." : "Sorry, I couldn't formulate a recommendation at this moment.");
    
  } catch (error: any) {
    console.error("Gemini API Request Failed:", error);

    if (error.status === 403 || (error.message && error.message.includes('API key'))) {
       console.error("HINT: Your API Key might be invalid or has restrictions.");
    }
    
    // Graceful fallback for connection errors
    return language === 'ar' 
      ? "الخبير الذكي غير متاح مؤقتاً. يرجى التحقق من اتصالك." 
      : "The AI Sommelier is temporarily unavailable. Please check your connection.";
  }
};
