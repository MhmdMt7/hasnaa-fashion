export type Language = 'ar' | 'en';
export type CategoryKey = 'casual' | 'accessories' | 'bags_shoes';

export interface ProductColor {
  nameAr: string;
  nameEn: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  category: CategoryKey;
  badge: { ar: string; en: string } | null;
  title: { ar: string; en: string };
  desc: { ar: string; en: string };
  price: number;
  image: string;
  colors: ProductColor[];
  sizes: string[];
}

export const FREE_SHIPPING_THRESHOLD = 1500;
export const STANDARD_SHIPPING_FEE = 75;

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    slug: 'two-piece-linen-beige-set',
    category: 'casual',
    badge: { ar: 'الأكثر مبيعاً', en: 'Bestseller' },
    title: { ar: 'طقم كتان بيج صيفي قطعتين', en: 'Two-Piece Linen Beige Set' },
    desc: {
      ar: 'طقم عملي وأنيق مصنوع من أجود أنواع الكتان الطبيعي المسامي، مثالي للإطلالات الصباحية والخروجات اليومية الراقية.',
      en: 'Effortless two-piece ensemble crafted from breathable natural linen, tailored for refined daytime outings.',
    },
    price: 1250,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80',
    colors: [
      { nameAr: 'بيج رملي', nameEn: 'Sand Beige', hex: '#D8C7B2' },
      { nameAr: 'أبيض عاجي', nameEn: 'Ivory White', hex: '#F5F2EB' },
      { nameAr: 'زيتوني هادئ', nameEn: 'Sage Olive', hex: '#7A8471' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'p2',
    slug: 'tailored-oversized-cream-blazer',
    category: 'casual',
    badge: { ar: 'جديد', en: 'New' },
    title: { ar: 'بليزر أوفرسايز بقصة كلاسيكية', en: 'Tailored Oversized Cream Blazer' },
    desc: {
      ar: 'بليزر بقصة عصرية مريحة مع بطانة داخلية ناعمة وأزرار بلون الصدف الطبيعي، يضفي لمسة احترافية على أي إطلالة.',
      en: 'Relaxed modern-fit blazer featuring soft satin lining and mother-of-pearl buttons for instant polish.',
    },
    price: 1480,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80',
    colors: [
      { nameAr: 'كريمي', nameEn: 'Warm Cream', hex: '#EFECE6' },
      { nameAr: 'أسود فاحم', nameEn: 'Jet Black', hex: '#1C1917' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'p3',
    slug: 'pleated-soft-terracotta-midi-dress',
    category: 'casual',
    badge: null,
    title: { ar: 'فستان ميدي بليسيه ناعم', en: 'Pleated Soft Terracotta Midi Dress' },
    desc: {
      ar: 'فستان ميدي بانسيابية عالية وتفاصيل بليسيه دقيقة مع حزام خصر قابل للتعديل لإبراز جمال القوام.',
      en: 'Flowy pleated midi dress with an adjustable waist tie designed for graceful movement all day.',
    },
    price: 1120,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=700&q=80',
    colors: [
      { nameAr: 'تيراكوتا دافئ', nameEn: 'Warm Terracotta', hex: '#9A5B4A' },
      { nameAr: 'كشمير وردي', nameEn: 'Dusty Rose', hex: '#C99A96' },
    ],
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'p4',
    slug: 'crisp-egyptian-cotton-poplin-shirt',
    category: 'casual',
    badge: { ar: 'جديد', en: 'New' },
    title: { ar: 'قميص قطن مصري فاخر بياقة عريضة', en: 'Crisp Egyptian Cotton Poplin Shirt' },
    desc: {
      ar: 'قميص أبيض ناصع من القطن المصري طويل التيلة بقصة مريحة تناسب العمل والجامعة والخروجات الكاجوال.',
      en: 'Long-staple Egyptian cotton poplin shirt with a relaxed silhouette suitable for work or weekend styling.',
    },
    price: 690,
    image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=700&q=80',
    colors: [
      { nameAr: 'أبيض ناصع', nameEn: 'Pure White', hex: '#FFFFFF' },
      { nameAr: 'أزرق سماوي', nameEn: 'Sky Blue', hex: '#B4CBE0' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'p5',
    slug: '18k-gold-plated-layered-necklace',
    category: 'accessories',
    badge: { ar: 'الأكثر مبيعاً', en: 'Bestseller' },
    title: { ar: 'عقد طبقات مطلي ذهب عيار 18', en: '18K Gold-Plated Layered Necklace' },
    desc: {
      ar: 'عقد رقيق من طبقتين مقاوم للصدأ وتغير اللون، مطلي بماء الذهب عيار 18 ليمنحكِ بريقاً هادئاً.',
      en: 'Tarnish-resistant double-chain necklace plated in 18K gold for a subtle, luminous everyday accent.',
    },
    price: 420,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80',
    colors: [
      { nameAr: 'ذهبي دافئ', nameEn: 'Warm Gold', hex: '#D4AF37' },
      { nameAr: 'فضي لامع', nameEn: 'Sterling Silver', hex: '#C0C0C0' },
    ],
    sizes: ['One Size'],
  },
  {
    id: 'p6',
    slug: 'freshwater-baroque-pearl-drop-earrings',
    category: 'accessories',
    badge: { ar: 'جديد', en: 'New' },
    title: { ar: 'أقراط لؤلؤ طبيعي بتصميم عصري', en: 'Freshwater Baroque Pearl Drop Earrings' },
    desc: {
      ar: 'أقراط خفيفة الوزن مرصعة بحبات اللؤلؤ الطبيعي، مثالية للمناسبات الخاصة والإطلالات المسائية.',
      en: 'Lightweight sculptural earrings set with organic freshwater pearls for timeless sophistication.',
    },
    price: 360,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80',
    colors: [{ nameAr: 'ذهبي ولؤلؤي', nameEn: 'Gold & Pearl', hex: '#E5C87B' }],
    sizes: ['One Size'],
  },
  {
    id: 'p7',
    slug: 'minimalist-petite-leather-strap-watch',
    category: 'accessories',
    badge: null,
    title: { ar: 'ساعة يد نسائية بسوار جلدي نحيف', en: 'Minimalist Petite Leather Strap Watch' },
    desc: {
      ar: 'ساعة يد كلاسيكية بميناء لؤلؤي مقاوم للخدش وسوار من الجلد الطبيعي الناعم مع ضمان لمدة عام.',
      en: 'Classic timepiece with a scratch-resistant mother-of-pearl dial and supple genuine leather strap.',
    },
    price: 980,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80',
    colors: [
      { nameAr: 'بني جملي', nameEn: 'Camel Tan', hex: '#A67B5B' },
      { nameAr: 'أسود كلاسيك', nameEn: 'Classic Black', hex: '#1C1917' },
    ],
    sizes: ['One Size'],
  },
  {
    id: 'p8',
    slug: 'printed-pure-silk-square-scarf',
    category: 'accessories',
    badge: null,
    title: { ar: 'وشاح حريري مطبوع بنقوش هندسية', en: 'Printed Pure Silk Square Scarf' },
    desc: {
      ar: 'وشاح ناعم الملمس يمكن تنسيقه حول الرقبة أو على مقبض الحقيبة لإضافة لمسة لونية راقية.',
      en: 'Silky-smooth square scarf designed to be styled around the neck, hair, or handbag handle.',
    },
    price: 310,
    image: 'https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?auto=format&fit=crop&w=700&q=80',
    colors: [{ nameAr: 'بيج وتيراكوتا', nameEn: 'Beige & Terracotta', hex: '#B57B68' }],
    sizes: ['One Size'],
  },
  {
    id: 'p9',
    slug: 'structured-top-handle-leather-bag',
    category: 'bags_shoes',
    badge: { ar: 'الأكثر مبيعاً', en: 'Bestseller' },
    title: { ar: 'حقيبة يد جلدية متوسطة بقفل ذهبي', en: 'Structured Top-Handle Leather Bag' },
    desc: {
      ar: 'حقيبة عملية بتصميم هندسي متين مع حزام كتف إضافي قابل للإزالة وجيوب داخلية منظمة.',
      en: 'Structured everyday satchel crafted from vegan pebble leather with a detachable crossbody strap.',
    },
    price: 1150,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80',
    colors: [
      { nameAr: 'جملي دافئ', nameEn: 'Warm Tan', hex: '#B07D56' },
      { nameAr: 'أسود', nameEn: 'Black', hex: '#1C1917' },
      { nameAr: 'كريمي', nameEn: 'Cream', hex: '#EAE3D5' },
    ],
    sizes: ['One Size'],
  },
  {
    id: 'p10',
    slug: 'pointed-toe-slingback-low-heel-flats',
    category: 'bags_shoes',
    badge: { ar: 'جديد', en: 'New' },
    title: { ar: 'حذاء باليرينا مدبب بكعب منخفض', en: 'Pointed-Toe Slingback Low-Heel Flats' },
    desc: {
      ar: 'حذاء مريح للغاية بنعل داخلي مبطن يناسب ساعات العمل الطويلة والمناسبات الرسمية.',
      en: 'Cushioned-insole slingback flats offering all-day comfort with an elongated, elegant silhouette.',
    },
    price: 890,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80',
    colors: [
      { nameAr: 'نيود بيج', nameEn: 'Nude Beige', hex: '#D6C3B1' },
      { nameAr: 'برغندي داكن', nameEn: 'Deep Burgundy', hex: '#63262E' },
    ],
    sizes: ['37', '38', '39', '40'],
  },
  {
    id: 'p11',
    slug: 'spacious-minimalist-work-tote-bag',
    category: 'bags_shoes',
    badge: null,
    title: { ar: 'حقيبة توت كبيرة للعمل والجامعة', en: 'Spacious Minimalist Work Tote Bag' },
    desc: {
      ar: 'حقيبة واسعة تتسع لجهاز اللابتوب والمستلزمات اليومية بخامة مقاومة للماء وخفيفة الوزن.',
      en: 'Generously sized water-resistant tote engineered to carry a 14-inch laptop and daily essentials.',
    },
    price: 950,
    image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=700&q=80',
    colors: [
      { nameAr: 'بني شوكولاتة', nameEn: 'Espresso Brown', hex: '#3D2B24' },
      { nameAr: 'رمادي رملي', nameEn: 'Taupe Grey', hex: '#9E9389' },
    ],
    sizes: ['One Size'],
  },
  {
    id: 'p12',
    slug: 'strappy-minimalist-leather-sandals',
    category: 'bags_shoes',
    badge: { ar: 'جديد', en: 'New' },
    title: { ar: 'صندل صيفي بأشرطة جلدية متقاطعة', en: 'Strappy Minimalist Leather Sandals' },
    desc: {
      ar: 'صندل صيفي خفيف بتصميم عصري وأشرطة ناعمة توفر ثباتاً وراحة مثالية طوال اليوم.',
      en: 'Lightweight summer sandals with soft crossover straps designed for effortless warm-weather wear.',
    },
    price: 760,
    image: 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=700&q=80',
    colors: [
      { nameAr: 'بني فاتح', nameEn: 'Light Cognac', hex: '#B8835A' },
      { nameAr: 'أبيض عاجي', nameEn: 'Ivory', hex: '#F3EFEA' },
    ],
    sizes: ['37', '38', '39', '40'],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getCategoryLabel(catKey: CategoryKey, lang: Language): string {
  const map: Record<CategoryKey, { ar: string; en: string }> = {
    casual: { ar: 'ملابس كاجوال وخروج', en: 'Casual & Outwear' },
    accessories: { ar: 'إكسسوارات وحلي', en: 'Accessories & Jewelry' },
    bags_shoes: { ar: 'حقائب وأحذية', en: 'Bags & Shoes' },
  };
  return map[catKey][lang];
}

export function formatPrice(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString('en-US');
  return lang === 'ar' ? `${formatted} ج.م` : `${formatted} EGP`;
}
