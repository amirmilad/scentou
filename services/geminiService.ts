
import { Language } from "../types";

// Keyword-based canned responses for the simulation
interface CannedResponse {
  keywords: string[];
  textEn: string;
  textAr: string;
}

const CANNED_RESPONSES: CannedResponse[] = [
  {
    keywords: ['ocean', 'sea', 'fresh', 'summer', 'beach', 'blue', 'water', 'bahr', 'sayf', 'ma', 'azraq', 'cool'],
    textEn: "For a refreshing aura, 'Oceanic Drift' is my impeccable choice. Its notes of sea salt and driftwood capture the liberating essence of the ocean breeze.",
    textAr: "لإحساس مليء بالانتعاش، 'Oceanic Drift' هو خياري الأمثل. نغمات ملح البحر والأخشاب الطافية تجسد جوهر نسيم المحيط المنعش."
  },
  {
    keywords: ['night', 'dark', 'evening', 'date', 'romantic', 'love', 'layl', 'hob', 'romance', 'aswad', 'dinner', 'ashaa'],
    textEn: "The evening calls for mystery. 'Midnight Jasmine' or 'Velvet Noir' would be exquisite. They offer deep, intoxicating floral and woody notes perfect for a romantic night out.",
    textAr: "المساء يتطلب الغموض. 'Midnight Jasmine' أو 'Velvet Noir' خيارات رائعة. تقدم نغمات زهرية وخشبية عميقة مثالية لأمسية رومانسية."
  },
  {
    keywords: ['oud', 'wood', 'strong', 'luxury', 'gold', 'royal', 'arab', 'khashab', 'qawi', 'fakh', 'thahab', 'king', 'queen'],
    textEn: "Your taste for opulence leads me to 'Oud Royale'. It is a regal masterpiece blending rare agarwood with amber, designed for those who command the room.",
    textAr: "ذوقك الرفيع يقودني إلى 'Oud Royale'. تحفة ملكية تمزج العود النادر مع العنبر، صممت لمن يفرض حضوره في المكان."
  },
  {
    keywords: ['sweet', 'vanilla', 'candy', 'soft', 'warm', 'flower', 'floral', 'halaw', 'zahr', 'naem', 'sugar', 'fruit'],
    textEn: "I sense a desire for warmth and allure. 'Golden Amber' wraps you in a radiant embrace of vanilla and musk, sophisticated yet undeniably inviting.",
    textAr: "أشعر برغبة في الدفء والجاذبية. 'Golden Amber' يغمرك بعناق متألق من الفانيليا والمسك، متطور وجذاب بلا شك."
  },
  {
    keywords: ['morning', 'work', 'office', 'clean', 'light', 'day', 'sabah', 'shughl', 'nadeef', 'khafeef', 'amal'],
    textEn: "For a distinguished daily wear, 'Cedar Mist' offers a crisp, clean profile. It is professional yet hints at an adventurous spirit with its vetiver heart.",
    textAr: "للاستخدام اليومي المتميز، 'Cedar Mist' يقدم طابعاً نقياً ومنعشاً. إنه احترافي ولكنه يلمح لروح المغامرة بقلبه من الفيتيفر."
  }
];

const DEFAULT_RESPONSES = {
  en: [
    "Based on your aura, I recommend 'Oud Royale'. It exudes a timeless sophistication that seems to match your description perfectly.",
    "Intriguing choice of words. 'Velvet Noir' comes to mind—a scent that balances shadow and light with dramatic flair.",
    "I believe 'Midnight Jasmine' would suit you well. It is a fragrance that tells a story of elegance and mystery.",
    "To match that sentiment, 'Golden Amber' is the quintessential choice. It resonates with a warm, luxurious glow."
  ],
  ar: [
    "بناءً على هالتك، أرشح لك 'Oud Royale'. إنه يبعث رقيّاً خالداً يبدو متطابقاً تماماً مع وصفك.",
    "كلماتك مثيرة للاهتمام. يخطر ببالي 'Velvet Noir'، عطر يوازن بين الظل والنور بلمسة درامية.",
    "أعتقد أن 'Midnight Jasmine' سيناسبك جداً. إنه عطر يروي قصة من الأناقة والغموض.",
    "لمحاكاة هذا الشعور، 'Golden Amber' هو الخيار الجوهري. يتناغم مع توهج دافئ وفاخر."
  ]
};

export const getPerfumeRecommendation = async (
  query: string,
  language: Language
): Promise<string> => {
  // Simulate AI thinking time to maintain the immersive experience
  await new Promise(resolve => setTimeout(resolve, 2000));

  const lowerQuery = query.toLowerCase();

  // Simple keyword matching logic to select a relevant canned response
  const matchedResponse = CANNED_RESPONSES.find(response => 
    response.keywords.some(keyword => lowerQuery.includes(keyword))
  );

  if (matchedResponse) {
    return language === 'ar' ? matchedResponse.textAr : matchedResponse.textEn;
  }

  // Fallback to a random sophisticated default response if no keywords match
  const defaults = DEFAULT_RESPONSES[language];
  return defaults[Math.floor(Math.random() * defaults.length)];
};
