
export type Language = 'en' | 'ar';

export interface Perfume {
  id: string;
  name: string;
  brand: string;
  price: number;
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
  navWishOrder: string;
  wishFormLabel: string;
  wishFormLabelNote: string;
  wishFormPlaceholder: string;
  wishFormSubmit: string;
  wishFormSending: string;
  wishFormSuccess: string;
  wishFormError: string;
  wishFormValidation: string;
  categoryAll: string;
  categoryMen: string;
  categoryWomen: string;
  categoryUnisex: string;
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
    joinCommunityBtn: "See More Reviews on Facebook",
    navWishOrder: "Custom Request",
    wishFormLabel: "Order Now What You Wish For",
    wishFormLabelNote: "Don't forget to write your full details so we can contact you",
    wishFormPlaceholder: "Wish for a perfume, a scent note, a feeling, or memories and we will make it for you — include your full details (name, phone, address)...",
    wishFormSubmit: "Send Request",
    wishFormSending: "Sending...",
    wishFormSuccess: "Your request has been sent successfully. Our concierge team will review it shortly.",
    wishFormError: "Unable to send your request right now. Please try again.",
    wishFormValidation: "Please write your request before sending.",
    categoryAll: "All",
    categoryMen: "Men",
    categoryWomen: "Women",
    categoryUnisex: "Unisex"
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
    joinCommunityBtn: "شاهد المزيد من الآراء على فيسبوك",
    navWishOrder: "اطلب ما تتمناه",
    wishFormLabel: "اطلب الآن ما تتمناه",
    wishFormLabelNote: "متنساش تكتب بياناتك كاملة عشان نعرف نتواصل معاك",
    wishFormPlaceholder: "تمني عطر أو نوته أو إحساسك أو ذكريات وإحنا هنفذهولك... واكتب بياناتك كاملة (الاسم، رقم الهاتف، العنوان)",
    wishFormSubmit: "إرسال الطلب",
    wishFormSending: "جاري الإرسال...",
    wishFormSuccess: "تم إرسال طلبك بنجاح، وسنعمل على توفير ما تتمناه.",
    wishFormError: "تعذر إرسال الطلب حالياً. يرجى المحاولة مرة أخرى.",
    wishFormValidation: "يرجى كتابة طلبك قبل الإرسال.",
    categoryAll: "الكل",
    categoryMen: "رجالي",
    categoryWomen: "نسائي",
    categoryUnisex: "للجنسين"
  }
};
