
export type Language = 'en' | 'ar';

export interface Perfume {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  notes: string[];
  descriptionEn: string;
  descriptionAr: string;
  category: 'Men' | 'Women' | 'Unisex';
}

export interface Review {
  id: string;
  name: string;
  commentEn: string;
  commentAr: string;
  rating: number;
}

export interface Translation {
  heroTitle: string;
  heroSubtitle: string;
  exploreBtn: string;
  aiConciergeBtn: string;
  featuredTitle: string;
  aiSectionTitle: string;
  aiSectionDesc: string;
  aiInputPlaceholder: string;
  aiSendBtn: string;
  footerRights: string;
  toggleTheme: string;
  languageName: string;
  priceTag: string;
  notesLabel: string;
  loading: string;
  navReviews: string;
  reviewsTitle: string;
  reviewsSubtitle: string;
  joinCommunityBtn: string;
}

export const TRANSLATIONS: Record<Language, Translation> = {
  en: {
    heroTitle: "Essence of Elegance",
    heroSubtitle: "Discover the world's most exquisite fragrances, curated for the discerning individual.",
    exploreBtn: "Explore Collection",
    aiConciergeBtn: "AI Scent Concierge",
    featuredTitle: "Curated Collection",
    aiSectionTitle: "The AI Sommelier",
    aiSectionDesc: "Describe your mood, occasion, or favorite memories, and let our AI curate the perfect scent profile for you.",
    aiInputPlaceholder: "E.g., I want a scent for a romantic dinner by the sea...",
    aiSendBtn: "Consult",
    footerRights: "All Rights Reserved. ScenToU.",
    toggleTheme: "Toggle Theme",
    languageName: "العربية",
    priceTag: "USD",
    notesLabel: "Notes",
    loading: "Consulting the experts...",
    navReviews: "Customer Reviews",
    reviewsTitle: "Voices of Luxury",
    reviewsSubtitle: "Join our exclusive community of fragrance enthusiasts.",
    joinCommunityBtn: "See More Reviews on Facebook"
  },
  ar: {
    heroTitle: "جوهر الأناقة",
    heroSubtitle: "اكتشف أرقى العطور العالمية، المختارة بعناية لأصحاب الذوق الرفيع.",
    exploreBtn: "استكشف المجموعة",
    aiConciergeBtn: "مستشار العطور الذكي",
    featuredTitle: "مجموعة مختارة",
    aiSectionTitle: "الخبير الذكي",
    aiSectionDesc: "صف مزاجك، مناسبتك، أو ذكرياتك المفضلة، ودع ذكاءنا الاصطناعي يختار لك ملف العطر المثالي.",
    aiInputPlaceholder: "مثلاً: أريد عطراً لعشاء رومانسي بجانب البحر...",
    aiSendBtn: "استشارة",
    footerRights: "جميع الحقوق محفوظة. ScenToU.",
    toggleTheme: "تغيير النمط",
    languageName: "English",
    priceTag: "دولار",
    notesLabel: "المكونات",
    loading: "جاري استشارة الخبراء...",
    navReviews: "آراء العملاء",
    reviewsTitle: "أصوات عملائنا",
    reviewsSubtitle: "انضم إلى مجتمعنا الحصري لعشاق العطور الفاخرة.",
    joinCommunityBtn: "شاهد المزيد من الآراء على فيسبوك"
  }
};
