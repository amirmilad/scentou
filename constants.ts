
import { Perfume, Review } from './types';

export const MOCK_PERFUMES: Perfume[] = [
  {
    id: '1',
    name: 'Oud Royale',
    brand: 'Maison Luxe',
    price: 350,
    // Clear glass bottle with dark liquid
    image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?q=80&w=800&auto=format&fit=crop',
    notes: ['Agarwood', 'Rose', 'Amber'],
    descriptionEn: 'A regal blend of rare agarwood and damask rose.',
    descriptionAr: 'مزيج ملكي من العود النادر والورد الجوري.',
    category: 'Unisex'
  },
  {
    id: '2',
    name: 'Midnight Jasmine',
    brand: 'Fleur de Nuit',
    price: 220,
    // Elegant tall bottle
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop',
    notes: ['Jasmine', 'Vanilla', 'Sandalwood'],
    descriptionEn: 'Capturing the intoxicating scent of jasmine blooming at night.',
    descriptionAr: 'يأسر رائحة الياسمين الساحرة المتفتحة في الليل.',
    category: 'Women'
  },
  {
    id: '3',
    name: 'Oceanic Drift',
    brand: 'Azure',
    price: 180,
    // Blue Cologne Bottle - High reliability
    image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?q=80&w=800&auto=format&fit=crop',
    notes: ['Sea Salt', 'Sage', 'Driftwood'],
    descriptionEn: 'Fresh, spirited, and completely free. The essence of the sea.',
    descriptionAr: 'منعش، مفعم بالحيوية، وحر تماماً. جوهر البحر.',
    category: 'Men'
  },
  {
    id: '4',
    name: 'Golden Amber',
    brand: 'Solaire',
    price: 290,
    // Golden luxurious bottle
    image: 'https://images.unsplash.com/photo-1592914610354-fd354ea45e48?q=80&w=800&auto=format&fit=crop',
    notes: ['Amber', 'Bergamot', 'Musk'],
    descriptionEn: 'Warm and inviting, like the golden hour sun.',
    descriptionAr: 'دافئ وجذاب، مثل شمس الساعة الذهبية.',
    category: 'Unisex'
  },
  {
    id: '5',
    name: 'Velvet Noir',
    brand: 'Maison Luxe',
    price: 410,
    // Dark luxury bottle
    image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=800&auto=format&fit=crop',
    notes: ['Black Truffle', 'Ylang Ylang', 'Patchouli'],
    descriptionEn: 'Dark, dramatic, and sophisticated.',
    descriptionAr: 'داكن، درامي، ومتطور.',
    category: 'Women'
  },
  {
    id: '6',
    name: 'Cedar Mist',
    brand: 'Verde',
    price: 195,
    // Minimalist/Nature bottle
    image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?q=80&w=800&auto=format&fit=crop',
    notes: ['Cedarwood', 'Vetiver', 'Citrus'],
    descriptionEn: 'A walk through a misty forest at dawn.',
    descriptionAr: 'نزهة عبر غابة ضبابية عند الفجر.',
    category: 'Men'
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Sarah M.',
    rating: 5,
    commentEn: 'The Oud Royale is absolutely stunning. Long-lasting and sophisticated.',
    commentAr: 'عود رويال مذهل تماماً. ثبات عالي ورائحة راقية جداً.'
  },
  {
    id: '2',
    name: 'Ahmed K.',
    rating: 5,
    commentEn: 'Exceptional service and the packaging is just world-class. Highly recommended.',
    commentAr: 'خدمة استثنائية وتغليف بمستوى عالمي. أنصح به بشدة.'
  },
  {
    id: '3',
    name: 'Jessica R.',
    rating: 4,
    commentEn: 'Midnight Jasmine is my new signature scent. Love the AI recommendations!',
    commentAr: 'ميدنايت ياسمين أصبح عطري المفضل. أحببت جداً ترشيحات الذكاء الاصطناعي!'
  }
];
