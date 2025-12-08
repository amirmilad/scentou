
import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

export const getPerfumeRecommendation = async (
  query: string,
  language: Language
): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;

    // Strict check for API key
    if (!apiKey || apiKey.trim() === '') {
      console.error("Gemini API Error: process.env.API_KEY is missing or empty.");
      console.warn("Deployment Hint: Go to Vercel Project Settings > Environment Variables and add 'API_KEY'.");
      return language === 'ar' 
        ? "عذراً، مفتاح الربط مع الخدمة غير موجود (API Key Missing). يرجى التحقق من إعدادات النظام." 
        : "System Alert: API Key is missing. Please configure it in your deployment settings.";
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

    // Provide helpful hints in the console based on error types
    if (error.status === 403 || (error.message && error.message.includes('API key'))) {
       console.error("HINT: Your API Key might be invalid or has restrictions.");
       return language === 'ar'
         ? "عذراً، هناك مشكلة في صلاحيات مفتاح API. يرجى المراجعة."
         : "Authentication Error: Please check your API Key configuration.";
    }
    
    // Generic fallback
    return language === 'ar' 
      ? "حدث خطأ غير متوقع أثناء الاتصال بالخبير الذكي. يرجى المحاولة لاحقاً." 
      : "An unexpected error occurred while consulting the AI expert. Please try again later.";
  }
};
