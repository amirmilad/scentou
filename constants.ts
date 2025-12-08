import { Perfume } from './types';

export const MOCK_PERFUMES: Perfume[] = [
  {
    id: '1',
    name: 'Oud Royale',
    brand: 'Maison Luxe',
    price: 350,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1541643600914-55230f353df9?q=80&w=800&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1582211594533-268f4f1edcb9?q=80&w=800&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1595535373192-fc0437bc299f?q=80&w=800&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1615162813356-141c55c63a18?q=80&w=800&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1616949755059-d97a96d67685?q=80&w=800&auto=format&fit=crop',
    notes: ['Cedarwood', 'Vetiver', 'Citrus'],
    descriptionEn: 'A walk through a misty forest at dawn.',
    descriptionAr: 'نزهة عبر غابة ضبابية عند الفجر.',
    category: 'Men'
  }
];