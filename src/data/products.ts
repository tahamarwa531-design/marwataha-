export type ProductSectionId =
  | 'kunafa'
  | 'basbousa'
  | 'gollash'
  | 'mixed-sweets'
  | 'platters';

export type CategoryFilter = 'الكل' | ProductSectionId;

export interface ProductSection {
  id: ProductSectionId;
  title: string;
  subtitle: string;
}

export interface Product {
  id: string;
  name: string;
  sectionId: ProductSectionId;
  category: string;
  unit: string;
  price: number;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const STORE_INFO = {
  name: 'الكنافة النابلسية',
  tagline: 'أصالة الطعم الشرقي، تُحضّر طازجة كل يوم بأجود السمن البلدي والمكسرات.',
  phones: [
    { display: '01007175732', href: 'tel:+201007175732' },
    { display: '01033800312', href: 'tel:+201033800312' },
    { display: '01554767774', href: 'tel:+201554767774' },
  ],
  whatsappNumber: '201007175732',
  branches: [
    {
      label: 'الفرع الأول',
      address: 'الفيوم - المسلة - بجوار مطعم مفرح',
    },
    {
      label: 'الفرع الثاني',
      address: 'الحادقة - بجوار موقف دمو - أمام جراج الأتوبيس القديم',
    },
  ],
  hours: 'يومياً من 11:00 صباحاً حتى 12:00 منتصف الليل',
  deliveryLocation: 'توصيل سريع داخل الفيوم · الدفع عند الاستلام',
  deliveryFee: 35,
  freeDeliveryThreshold: 500,
};

const IMG = {
  kunafa: '/src/assets/images/kunafa_nabulsiya_1797779984600.jpg',
  kunafaMango: '/src/assets/images/kunafa_mango_1797781885025.jpg',
  kunafaAsawer: '/src/assets/images/kunafa_asawer_1797781887220.jpg',
  baklava: '/src/assets/images/baklava_pistachio_1797779985248.jpg',
  basbousa: '/src/assets/images/basbousa_almonds_1797779985980.jpg',
  basbousaPistachio: '/src/assets/images/basbousa_pistachio_1797781888710.jpg',
  gollash: '/src/assets/images/gollash_pastry_1797779986170.jpg',
  balahElSham: '/src/assets/images/balah_el_sham_1797779986315.jpg',
  sawabeZeinab: '/src/assets/images/sawabe_zeinab_1797779985866.jpg',
  qatayef: '/src/assets/images/qatayef_nuts_1797781887266.jpg',
  madlaa: '/src/assets/images/madlaa_caramel_1797781888294.jpg',
  platter: '/src/assets/images/mixed_oriental_platter_1797781887996.jpg',
};

export const HERO_IMAGE = {
  src: IMG.kunafa,
  alt: 'صينية الكنافة النابلسية الساخنة بالجبن العكاوي الذائب والفستق الحلبي',
};

export const PRODUCT_SECTIONS: ProductSection[] = [
  {
    id: 'kunafa',
    title: 'قسم الكنافة',
    subtitle: 'كنافة نابلسية ساخنة، أساور محشوة، وكنافة بالفواكه والمكسرات.',
  },
  {
    id: 'basbousa',
    title: 'قسم البسبوسة',
    subtitle: 'بسبوسة سميد مرملة بالسمن البلدي مع تشكيلة إضافات غنية.',
  },
  {
    id: 'gollash',
    title: 'قسم الجلاش',
    subtitle: 'جلاش مورّق، بقلاوة، بلح الشام، صوابع زينب، زلابية، وقطايف.',
  },
  {
    id: 'mixed-sweets',
    title: 'قسم حلويات مشكل',
    subtitle: 'المدلعة بأنواعها، رموش الست، الشكلمة، البسيمة، الهريسة، والبوغاشة.',
  },
  {
    id: 'platters',
    title: 'قسم الأطباق',
    subtitle: 'أطباق جاهزة وتشكيلات مشكل مثالية للضيافة والعائلات.',
  },
];

export const PRODUCTS: Product[] = [
  // قسم الكنافة
  {
    id: 'k-nabulsiya',
    name: 'كنافة نابلسية',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 280,
    image: IMG.kunafa,
    imageAlt: 'كنافة نابلسية ساخنة بالجبن الذائب والفستق',
  },
  {
    id: 'k-nabulsiya-naema',
    name: 'كنافة نابلسية ناعمة',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 280,
    image: IMG.kunafa,
    imageAlt: 'كنافة نابلسية ناعمة بالجبن العكاوي والفستق',
  },
  {
    id: 'k-mango',
    name: 'كنافة مانجو',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 240,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_9.23.26_PM_4f62cc10.jpeg',
    imageAlt: 'صينية كنافة مانجو طازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_50%]',
  },
  {
    id: 'k-qeshta',
    name: 'كنافة قشطة',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 200,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_9.32.36_PM_1be330e0.jpeg',
    imageAlt: 'كنافة بالقشطة والفستق من الكنافة النابلسية',
    imagePosition: 'object-[50%_45%]',
  },
  {
    id: 'k-nutella-basma',
    name: 'كنافة نوتيلا بصمة',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 220,
    image: '/assets/aistudio/images__6__01f81d02.jpg',
    imageAlt: 'كنافة نوتيلا بصمة بالفستق من الكنافة النابلسية',
    imagePosition: 'object-[50%_55%]',
  },
  {
    id: 'k-nuts',
    name: 'كنافة مكسرات',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 300,
    image: IMG.kunafaAsawer,
    imageAlt: 'كنافة فاخرة محشوة بالمكسرات المحمصة',
  },
  {
    id: 'k-asawer-nutella',
    name: 'كنافة أساور نوتيلا',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 250,
    image: '/assets/aistudio/Chocolate-Filled_Kataifi_Nest_Tray_b15b2fbc.png',
    imageAlt: 'صينية كنافة أساور نوتيلا طازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_58%]',
  },
  {
    id: 'k-asawer-nuts',
    name: 'كنافة أساور مكسرات',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 250,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_9.32.26_PM_79c4f880.jpeg',
    imageAlt: 'كنافة أساور مكسرات طازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_52%]',
  },
  {
    id: 'k-asawer-lotus',
    name: 'كنافة أساور لوتس',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 250,
    image: '/assets/aistudio/Glossy_Orange_Kataifi_Nest_Tray_366b94fd.png',
    imageAlt: 'صينية كنافة أساور لوتس طازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_62%]',
  },
  {
    id: 'k-asawer-pistachio',
    name: 'كنافة أساور بستاشيو',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 250,
    image: '/assets/aistudio/Golden_Pistachio_Kataifi_Nests_f12f240d.png',
    imageAlt: 'صينية كنافة أساور بستاشيو طازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_58%]',
  },
  {
    id: 'k-sada',
    name: 'كنافة سادة',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 160,
    image: '/assets/aistudio/Golden_Kunafa_on_Marble_Counter_766cd904.png',
    imageAlt: 'صينية كنافة سادة ذهبية طازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_55%]',
  },
  {
    id: 'k-sada-cigar',
    name: 'كنافة سادة سيجار',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 170,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_9.32.36_PM_c1481c5e.jpeg',
    imageAlt: 'صينية كنافة سادة سيجار طازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_45%]',
  },
  {
    id: 'k-slices-coconut',
    name: 'كنافة شرائح جوز الهند',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 220,
    image: '/assets/aistudio/Golden_Coconut_Kunafa_Squares_80c5fd32.png',
    imageAlt: 'شرائح كنافة بجوز الهند من الكنافة النابلسية',
    imagePosition: 'object-center',
  },
  {
    id: 'k-slices-peanut',
    name: 'كنافة شرائح سوداني',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 230,
    image: '/assets/aistudio/Golden_Peanut_Kunafa_Squares_2e0bc0e2.png',
    imageAlt: 'شرائح كنافة بالسوداني المحمص من الكنافة النابلسية',
    imagePosition: 'object-center',
  },
  {
    id: 'k-slices-nuts',
    name: 'كنافة شرائح مكسرات',
    sectionId: 'kunafa',
    category: 'قسم الكنافة',
    unit: 'كيلو',
    price: 260,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_9.32.16_PM_8a27deb4.jpeg',
    imageAlt: 'كنافة شرائح مكسرات بالفستق والعسل من الكنافة النابلسية',
    imagePosition: 'object-[50%_50%]',
  },

  // قسم البسبوسة
  {
    id: 'b-sada',
    name: 'بسبوسة سادة',
    sectionId: 'basbousa',
    category: 'قسم البسبوسة',
    unit: 'كيلو',
    price: 160,
    image: '/assets/aistudio/Golden_Kataifi_Dessert_Display_0759ef6a.png',
    imageAlt: 'صينية بسبوسة سادة ذهبية طازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_55%]',
  },
  {
    id: 'b-hazelnut',
    name: 'بسبوسة بندق',
    sectionId: 'basbousa',
    category: 'قسم البسبوسة',
    unit: 'كيلو',
    price: 230,
    image: '/assets/aistudio/images__3__fc931a49.jpg',
    imageAlt: 'صينية بسبوسة بندق طازجة من الكنافة النابلسية',
    imagePosition: 'object-top',
  },
  {
    id: 'b-almond',
    name: 'بسبوسة لوز',
    sectionId: 'basbousa',
    category: 'قسم البسبوسة',
    unit: 'كيلو',
    price: 230,
    image: IMG.basbousa,
    imageAlt: 'بسبوسة بحبات اللوز المحمص',
  },
  {
    id: 'b-pistachio',
    name: 'بسبوسة بستاشيو',
    sectionId: 'basbousa',
    category: 'قسم البسبوسة',
    unit: 'كيلو',
    price: 230,
    image: '/assets/aistudio/Glossy_Pistachio_Dessert_Grid_250ef718.png',
    imageAlt: 'صينية بسبوسة بستاشيو بالفستق الحلبي من الكنافة النابلسية',
    imagePosition: 'object-[50%_55%]',
  },
  {
    id: 'b-lotus',
    name: 'بسبوسة لوتس',
    sectionId: 'basbousa',
    category: 'قسم البسبوسة',
    unit: 'كيلو',
    price: 230,
    image: IMG.madlaa,
    imageAlt: 'بسبوسة بطبقة اللوتس اللذيذة',
  },
  {
    id: 'b-qeshta',
    name: 'بسبوسة قشطة',
    sectionId: 'basbousa',
    category: 'قسم البسبوسة',
    unit: 'كيلو',
    price: 230,
    image: '/assets/aistudio/Creamy_Kunafa_with_Pistachio_and_Cherry_697c73b1.png',
    imageAlt: 'صينية بسبوسة قشطة مزينة بالفستق والكريز من الكنافة النابلسية',
    imagePosition: 'object-[50%_58%]',
  },
  {
    id: 'b-nutella',
    name: 'بسبوسة نوتيلا',
    sectionId: 'basbousa',
    category: 'قسم البسبوسة',
    unit: 'كيلو',
    price: 230,
    image: IMG.basbousaPistachio,
    imageAlt: 'بسبوسة بالشوكولاتة والنوتيلا',
  },

  // قسم الجلاش
  {
    id: 'g-sada',
    name: 'جلاش سادة',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 160,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_9.02.58_PM_46435e35.jpeg',
    imageAlt: 'صينية جلاش سادة ذهبي طازج من الكنافة النابلسية',
    imagePosition: 'object-[50%_78%]',
  },
  {
    id: 'g-lotus',
    name: 'جلاش لوتس',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 220,
    image: IMG.gollash,
    imageAlt: 'جلاش مقرمش بكريمة اللوتس',
  },
  {
    id: 'g-nuts',
    name: 'جلاش محشي مكسرات',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 220,
    image: IMG.gollash,
    imageAlt: 'جلاش محشي بالمكسرات المحمصة',
  },
  {
    id: 'g-kunafa-nuts',
    name: 'جلاش محشي كنافة ومكسرات',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 220,
    image: IMG.gollash,
    imageAlt: 'جلاش محشي كنافة ومكسرات',
  },
  {
    id: 'g-nutella-pistachio',
    name: 'جلاش شوكولاتة',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 220,
    image: '/assets/aistudio/Chocolate-Drizzled_Kataifi_Pastries_Tray_b6fe7e94.png',
    imageAlt: 'صينية جلاش شوكولاتة طازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_58%]',
  },
  {
    id: 'g-baklava-nest',
    name: 'بقلاوة عش',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 220,
    image: IMG.kunafaAsawer,
    imageAlt: 'بقلاوة عش البلبل الذهبية بالمكسرات',
  },
  {
    id: 'g-baklava-sandwich',
    name: 'بقلاوة ساندوتش',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 220,
    image: IMG.baklava,
    imageAlt: 'بقلاوة ساندوتش هشة ومورقة بالفستق',
  },
  {
    id: 'g-balah-el-sham',
    name: 'بلح الشام',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 160,
    image: IMG.balahElSham,
    imageAlt: 'أصابع بلح الشام الذهبية المقرمشة',
  },
  {
    id: 'g-sawabe-zeinab',
    name: 'صوابع زينب',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 160,
    image: IMG.sawabeZeinab,
    imageAlt: 'صوابع زينب التقليدية الذهبية',
  },
  {
    id: 'g-zalabia',
    name: 'زلابية',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 160,
    image: '/assets/aistudio/images__2__3f140b77.jpg',
    imageAlt: 'زلابية ذهبية هشة ومقرمشة من الكنافة النابلسية',
    imagePosition: 'object-center',
  },
  {
    id: 'g-qatayef-nuts',
    name: 'قطايف مكسرات',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 180,
    image: IMG.qatayef,
    imageAlt: 'قطايف ذهبية محشوة بالمكسرات',
  },
  {
    id: 'g-qatayef-dates',
    name: 'قطايف عجوة',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 150,
    image: IMG.qatayef,
    imageAlt: 'قطايف محشوة بالعجوة الطازجة',
  },
  {
    id: 'g-qatayef-nutella',
    name: 'قطايف نوتيلا',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 180,
    image: IMG.qatayef,
    imageAlt: 'قطايف محشوة بالشوكولاتة والنوتيلا',
  },
  {
    id: 'g-qatayef-qeshta',
    name: 'قطايف قشطة',
    sectionId: 'gollash',
    category: 'قسم الجلاش',
    unit: 'كيلو',
    price: 180,
    image: IMG.qatayef,
    imageAlt: 'قطايف محشوة بالقشطة الطازجة',
  },

  // قسم حلويات مشكل
  {
    id: 'm-madlaa-lotus',
    name: 'مدلعة لوتس',
    sectionId: 'mixed-sweets',
    category: 'قسم حلويات مشكل',
    unit: 'كيلو',
    price: 220,
    image: IMG.madlaa,
    imageAlt: 'مدلعة طبقات بكريمة اللوتس',
  },
  {
    id: 'm-madlaa-caramel',
    name: 'مدلعة كراميل',
    sectionId: 'mixed-sweets',
    category: 'قسم حلويات مشكل',
    unit: 'كيلو',
    price: 220,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_9.23.38_PM_ddabf050.jpeg',
    imageAlt: 'صينية مدلعة كراميل طازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_70%]',
  },
  {
    id: 'm-madlaa-strawberry',
    name: 'مدلعة فراولة',
    sectionId: 'mixed-sweets',
    category: 'قسم حلويات مشكل',
    unit: 'كيلو',
    price: 220,
    image: '/assets/aistudio/Strawberry_Glazed_Kunafa_Tray_28eb17be.png',
    imageAlt: 'صينية مدلعة فراولة طازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_58%]',
  },
  {
    id: 'm-coconut-jam',
    name: 'مربة جوز الهند',
    sectionId: 'mixed-sweets',
    category: 'قسم حلويات مشكل',
    unit: 'كيلو',
    price: 250,
    image: '/assets/aistudio/Coconut_Burfi_with_Pistachio_Garnish_6fb08658.png',
    imageAlt: 'صينية مربة جوز الهند بالفستق من الكنافة النابلسية',
    imagePosition: 'object-[50%_55%]',
  },
  {
    id: 'm-ladida-nuts',
    name: 'لديده مكسرات',
    sectionId: 'mixed-sweets',
    category: 'قسم حلويات مشكل',
    unit: 'كيلو',
    price: 250,
    image: '/assets/aistudio/Nut-Topped_Coconut_Dessert_Tray_49988135.png',
    imageAlt: 'صينية لديدة بالمكسرات طازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_55%]',
  },
  {
    id: 'm-rmoush',
    name: 'رموش الست',
    sectionId: 'mixed-sweets',
    category: 'قسم حلويات مشكل',
    unit: 'كيلو',
    price: 220,
    image: '/assets/aistudio/Golden_Cookie_Tray_with_Arabic_Sign_5cc35801.png',
    imageAlt: 'صينية رموش الست الذهبية الطازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_58%]',
  },
  {
    id: 'm-shaklama',
    name: 'شكلمة فرن',
    sectionId: 'mixed-sweets',
    category: 'قسم حلويات مشكل',
    unit: 'كيلو',
    price: 220,
    image: '/assets/aistudio/images__4__089c67cd.jpg',
    imageAlt: 'شكلمة فرن ذهبية بجوز الهند والكريز من الكنافة النابلسية',
    imagePosition: 'object-[50%_58%]',
  },
  {
    id: 'm-basima-nuts',
    name: 'بسيمة مكسرات',
    sectionId: 'mixed-sweets',
    category: 'قسم حلويات مشكل',
    unit: 'كيلو',
    price: 230,
    image: '/assets/aistudio/images__5__bcc4b97e.jpg',
    imageAlt: 'بسيمة مكسرات ذهبية طازجة من الكنافة النابلسية',
    imagePosition: 'object-[50%_72%]',
  },
  {
    id: 'm-hareesa',
    name: 'هريسة',
    sectionId: 'mixed-sweets',
    category: 'قسم حلويات مشكل',
    unit: 'كيلو',
    price: 230,
    image: '/assets/aistudio/Golden_Harissa_Dessert_Tray_eb2e9451.png',
    imageAlt: 'صينية هريسة ذهبية باللوز من الكنافة النابلسية',
    imagePosition: 'object-[50%_55%]',
  },
  {
    id: 'm-boghacha-piece',
    name: 'بوغاشة قطعة',
    sectionId: 'mixed-sweets',
    category: 'قسم حلويات مشكل',
    unit: 'قطعة',
    price: 30,
    image: '/assets/aistudio/images_92b3516b.jpg',
    imageAlt: 'بوغاشة قطعة ذهبية هشة بالفستق من الكنافة النابلسية',
    imagePosition: 'object-center',
  },

  // قسم الأطباق
  {
    id: 'p-small',
    name: 'طبق صغير',
    sectionId: 'platters',
    category: 'قسم الأطباق',
    unit: 'طبق',
    price: 40,
    image: IMG.platter,
    imageAlt: 'طبق حلويات شرقية صغير مشكل',
  },
  {
    id: 'p-medium',
    name: 'طبق وسط',
    sectionId: 'platters',
    category: 'قسم الأطباق',
    unit: 'طبق',
    price: 50,
    image: IMG.platter,
    imageAlt: 'طبق حلويات شرقية وسط مشكل',
  },
  {
    id: 'p-large',
    name: 'طبق كبير',
    sectionId: 'platters',
    category: 'قسم الأطباق',
    unit: 'طبق',
    price: 60,
    image: IMG.platter,
    imageAlt: 'طبق حلويات شرقية كبير مشكل',
  },
  {
    id: 'p-kilo-sada',
    name: 'كيلو مشكل سادة',
    sectionId: 'platters',
    category: 'قسم الأطباق',
    unit: 'كيلو',
    price: 180,
    image: IMG.platter,
    imageAlt: 'كيلو مشكل حلويات شرقية سادة',
  },
  {
    id: 'p-kilo-mixed',
    name: 'كيلو مشكل',
    sectionId: 'platters',
    category: 'قسم الأطباق',
    unit: 'كيلو',
    price: 250,
    image: IMG.platter,
    imageAlt: 'كيلو مشكل حلويات شرقية فاخر بالمكسرات',
  },
];

export type WeightKey = 'full' | 'half' | 'quarter';

export interface WeightOption {
  key: WeightKey;
  label: string;
  multiplier: number;
}

export const WEIGHT_OPTIONS: WeightOption[] = [
  { key: 'full', label: 'كيلو', multiplier: 1 },
  { key: 'half', label: 'نص كيلو', multiplier: 0.5 },
  { key: 'quarter', label: 'ربع كيلو', multiplier: 0.25 },
];

export function supportsWeightSelection(product: Product): boolean {
  return product.unit === 'كيلو' && product.sectionId !== 'platters';
}

export function calculatePriceForWeight(
  kiloPrice: number,
  weightKey: WeightKey
): number {
  const option = WEIGHT_OPTIONS.find((opt) => opt.key === weightKey);
  if (!option || option.multiplier === 1) return kiloPrice;
  return Math.round((kiloPrice * option.multiplier) / 5) * 5;
}

export function getWeightLabel(product: Product, weightKey: WeightKey): string {
  if (!supportsWeightSelection(product)) return product.unit;
  return WEIGHT_OPTIONS.find((opt) => opt.key === weightKey)?.label ?? product.unit;
}

export function getCartItemKey(productId: string, weightKey: WeightKey): string {
  return `${productId}__${weightKey}`;
}

export function formatPrice(amount: number): string {
  return `${amount.toLocaleString('ar-EG')} ج.م`;
}
