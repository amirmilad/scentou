
import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

const MOCK_RECOMMENDATIONS = {
  en: [
    "Based on your description, 'Oud Royale' is the perfect match. Its rare agarwood notes resonate with the sophistication you seek.",
    "I believe 'Midnight Jasmine' captures the mood beautifully. The intoxicating floral scent evokes a sense of nightly mystery.",
    "For a fresh and spirited vibe, 'Oceanic Drift' is my top recommendation. It embodies the freedom of the sea.",
    "Your request brings 'Golden Amber' to mind. Warm, inviting, and radiantly elegant like the golden hour.",
    "I suggest 'Velvet Noir' for its dramatic depth. A sophisticated choice that leaves a lasting impression."
  ],
  ar: [
    "بناءً على وصفك، 'Oud Royale' هو الخيار الأمثل. نغمات العود النادر تتناغم مع الرقي الذي تبحث عنه.",
    "أعتقد أن 'Midnight Jasmine' يجسد المزاج بشكل جميل. رائحة الزهور الساحرة تثير حساً من الغموض الليلي.",
    "للحصول على طابع منعش وحيوي، 'Oceanic Drift' هو ترشيحي الأول. إنه يجسد حرية البحر.",
    "طلبك يذكرني بـ 'Golden Amber'. دافئ، جذاب، ومتألق بأناقة تشبه الساعة الذهبية.",
    "أقترح 'Velvet Noir' لعمقه الدرامي. خيار متطور يترك انطباعاً دائماً."
  ]
};

export const getPerfumeRecommendation = async (
  query: string,
  language: Language
): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;

    // Check for API key presence
    if (!apiKey || apiKey.trim() === '') {
      console.warn("API_KEY not found. Switching to Simulation Mode.");
      
      // Simulate thinking delay to mimic AI processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mocks = MOCK_RECOMMENDATIONS[language];
      const recommendation = mocks[Math.floor(Math.random() * mocks.length)];
      
      return recommendation;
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
