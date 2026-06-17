export const mockUsers = [
  {
    id: 1,
    email: "admin@bookstore.com",
    password: "admin123",
    role: "admin",
  },
];

export const mockBooks = [
  {
    id: 1,
    title: "مقدمة في ابن خلدون",
    author: "علي عبدالواحد وافي",
    mainCategory: "تاريخ",
    subCategories: ["فلسفة", "اجتماع"],
    stock: 15,
    price: 120,
    coverImage: "https://via.placeholder.com/150",
    description: "دراسة تحليلية لمقدمة ابن خلدون وتأسيس علم الاجتماع.",
  },
  {
    id: 2,
    title: "الخيمياء والتصوف",
    author: "جلال الدين الرومي",
    mainCategory: "فلسفة",
    subCategories: ["تصوف", "روحانيات"],
    stock: 0, // تعمدنا جعل الكمية صفر لتجربة زر إظهار الكتب المباعة
    price: 85,
    coverImage: "https://via.placeholder.com/150",
    description: "كتاب يتعمق في أسرار النفس البشرية.",
  },
  {
    id: 3,
    title: "تصميم واجهات المستخدم",
    author: "أحمد حسن",
    mainCategory: "تكنولوجيا",
    subCategories: ["تصميم", "برمجة"],
    stock: 8,
    price: 250,
    coverImage: "https://via.placeholder.com/150",
    description: "دليلك الشامل لتصميم واجهات مستخدم احترافية.",
  },
  {
    id: 4,
    title: "تاريخ الأندلس المفقود",
    author: "طارق السويدان",
    mainCategory: "تاريخ",
    subCategories: ["إسلامي", "أوروبا"],
    stock: 3,
    price: 150,
    coverImage: "https://via.placeholder.com/150",
    description: "موسوعة شاملة لتاريخ المسلمين في الأندلس.",
  },
  {
    id: 5,
    title: "أساسيات لغة JavaScript",
    author: "يوسف محمد",
    mainCategory: "تكنولوجيا",
    subCategories: ["برمجة", "تطوير ويب"],
    stock: 0, // مباع بالكامل
    price: 190,
    coverImage: "https://via.placeholder.com/150",
    description: "تعلم الجافاسكريبت من الصفر حتى الاحتراف.",
  }
];