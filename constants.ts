
import { Perfume, Review } from './types';

export const MOCK_PERFUMES: Perfume[] = [
  {
    id: '1',
    name: 'Oud Royale',
    brand: 'Maison Luxe',
    price: 350,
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
    notes: ['Cedarwood', 'Vetiver', 'Citrus'],
    descriptionEn: 'A walk through a misty forest at dawn.',
    descriptionAr: 'نزهة عبر غابة ضبابية عند الفجر.',
    category: 'Men'
  },
  {
    id: '7',
    name: 'Saffron Suede',
    brand: 'Atelier d’Or',
    price: 330,
    notes: ['Saffron', 'Leather', 'Tonka Bean'],
    descriptionEn: 'Spiced Persian saffron draped over supple warm suede.',
    descriptionAr: 'زعفران فاخر متناغم مع لمسة الجلد الدافئ وحبوب التونكا.',
    category: 'Unisex'
  },
  {
    id: '8',
    name: 'Rose d’Orient',
    brand: 'Fleur de Nuit',
    price: 265,
    notes: ['Taif Rose', 'Pink Pepper', 'Cashmere Wood'],
    descriptionEn: 'Velvety Taif rose spiced with crisp pink pepper and soft woods.',
    descriptionAr: 'ورد الطائف المخملي مع الفلفل الوردي وأخشاب الكشمير.',
    category: 'Women'
  },
  {
    id: '9',
    name: 'Smoked Vetiver',
    brand: 'Noir Botanique',
    price: 245,
    notes: ['Vetiver', 'Black Cardamom', 'Guaiac Wood'],
    descriptionEn: 'Earthy smoked roots balanced by cool aromatic spices.',
    descriptionAr: 'جذور الفيتيفر المدخنة متوازنة مع الهيل الأسود والتوابل الهادئة.',
    category: 'Men'
  },
  {
    id: '10',
    name: 'White Iris',
    brand: 'Lumière',
    price: 275,
    notes: ['Iris', 'White Tea', 'Powdery Musk'],
    descriptionEn: 'Airy, porcelain-smooth iris with delicate white tea leaves.',
    descriptionAr: 'سوسن ناعم كالحرير ممزوج بأوراق الشاي الأبيض والمسك النقي.',
    category: 'Women'
  },
  {
    id: '11',
    name: 'Bergamot Soleil',
    brand: 'Solaire',
    price: 210,
    notes: ['Calabrian Bergamot', 'Neroli', 'White Cedar'],
    descriptionEn: 'Sun-drenched Mediterranean citrus brightened with crisp neroli.',
    descriptionAr: 'حمضيات متوسطية مشرقة مع زهر البرتقال والأرز الأبيض.',
    category: 'Unisex'
  },
  {
    id: '12',
    name: 'Tobacco Reserve',
    brand: 'Maison Luxe',
    price: 380,
    notes: ['Tobacco Leaf', 'Honey', 'Cinnamon'],
    descriptionEn: 'Rich cured tobacco leaves sweetened by wild honey and warm spice.',
    descriptionAr: 'أوراق التبغ الفاخرة ممزوجة بالعسل البري ولمسة قرفة دافئة.',
    category: 'Men'
  },
  {
    id: '13',
    name: 'Peony Silk',
    brand: 'Lumière',
    price: 230,
    notes: ['Peony', 'Lychee', 'White Amber'],
    descriptionEn: 'Radiant dewy peony petals over soft crystal amber.',
    descriptionAr: 'بتلات الفاوانيا الندية مع لمسة الليتشي والعنبر الأبيض.',
    category: 'Women'
  },
  {
    id: '14',
    name: 'Obsidian Leather',
    brand: 'Noir Botanique',
    price: 360,
    notes: ['Black Leather', 'Birch Tar', 'Juniper Berry'],
    descriptionEn: 'Commanding dark leather softened by crisp alpine juniper.',
    descriptionAr: 'جلد أسود مهيب مخفف بنفحات العرعر المنعشة.',
    category: 'Men'
  },
  {
    id: '15',
    name: 'Fig & Santal',
    brand: 'Verde',
    price: 255,
    notes: ['Green Fig', 'Sandalwood', 'Coconut Milk'],
    descriptionEn: 'Creamy sandalwood woven with sunlit fig leaves and warm skin musk.',
    descriptionAr: 'خشب الصندل الكريمي منسوج مع أوراق التين الخضراء الدافئة.',
    category: 'Unisex'
  },
  {
    id: '16',
    name: 'Ambre Mystique',
    brand: 'Atelier d’Or',
    price: 395,
    notes: ['Labdanum', 'Frankincense', 'Benzoin'],
    descriptionEn: 'Sacred resins and balsamic amber trailing into a hypnotic finish.',
    descriptionAr: 'راتنجات البخور واللابدانوم تذوب في قاعدة عنبرية آسرة.',
    category: 'Unisex'
  },
  {
    id: '17',
    name: 'Neroli Azure',
    brand: 'Azure',
    price: 205,
    notes: ['Orange Blossom', 'Mandarin', 'Ambroxan'],
    descriptionEn: 'Crisp coastal air infused with sunlit orange blossoms.',
    descriptionAr: 'نسيم ساحلي نقي معبأ بأزهار البرتقال المشمسة.',
    category: 'Women'
  },
  {
    id: '18',
    name: 'Oud Imperial',
    brand: 'Atelier d’Or',
    price: 440,
    notes: ['Cambodian Oud', 'Saffron', 'Dark Patchouli'],
    descriptionEn: 'Deep aged Cambodian oud elevated by noble spices.',
    descriptionAr: 'عود كمبودي معتق عميق يرتقي بتوابل فاخرة نادرة.',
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
