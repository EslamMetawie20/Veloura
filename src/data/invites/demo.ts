import { InvitationConfig } from "../../types/invitation";

export const demoInvite: InvitationConfig = {
  slug: "demo",
  template: "arabic-royal",
  defaultLanguage: "en",
  direction: {
    en: "ltr",
    ar: "rtl"
  },
  couple: {
    groomName: "Omar Hassan",
    brideName: "Farah Adel",
    displayName: {
      en: "Omar & Farah",
      ar: "عمر و فرح"
    }
  },
  event: {
    type: {
      en: "Wedding Celebration",
      ar: "احتفال زفاف"
    },
    date: "2026-09-18",
    day: {
      en: "Friday",
      ar: "الجمعة"
    },
    time: {
      en: "07:30 PM",
      ar: "٠٧:٣٠ مساءً"
    },
    countdownTarget: "2026-09-18T19:30:00"
  },
  venue: {
    name: {
      en: "Royal Garden Hall",
      ar: "قاعة الرويال جاردن"
    },
    addressLine1: {
      en: "90 El Tesaeen Street, Fifth Settlement",
      ar: "٩٠ شارع التسعين، التجمع الخامس"
    },
    addressLine2: {
      en: "New Cairo, Cairo, Egypt",
      ar: "القاهرة الجديدة، القاهرة، مصر"
    },
    googleMapsUrl: "https://maps.google.com/?q=Royal+Garden+Hall+New+Cairo+Egypt"
  },
  welcomeText: {
    en: "With love, joy, and grateful hearts, we invite you to celebrate the beginning of our forever.",
    ar: "بكل الحب والسعادة، نتشرف بدعوتكم لمشاركتنا الاحتفال ببداية حياتنا الجديدة معاً."
  },
  storyText: {
    en: "A beautiful journey brought us together, and now we are ready to begin our next chapter surrounded by the people we love most.",
    ar: "جمعتنا رحلة جميلة، والآن نحن مستعدون لبدء فصل جديد من حياتنا محاطين بأكثر الناس الذين نحبهم."
  },
  timeline: [
    {
      "time": { "en": "07:00 PM", "ar": "٠٧:٠٠ م" },
      "title": { "en": "Guest Reception", "ar": "استقبال الضيوف" },
      "description": { "en": "Doors open and guests arrive", "ar": "فتح الأبواب ووصول المدعوين" }
    },
    {
      "time": { "en": "07:45 PM", "ar": "٠٧:٤٥ م" },
      "title": { "en": "Wedding Ceremony", "ar": "مراسم الزفاف" },
      "description": { "en": "The official celebration begins", "ar": "بدء الاحتفال الرسمي" }
    },
    {
      "time": { "en": "08:30 PM", "ar": "٠٨:٣٠ م" },
      "title": { "en": "Dinner Service", "ar": "تقديم العشاء" },
      "description": { "en": "Buffet and refreshments", "ar": "بوفيه مفتوح ومشروبات" }
    },
    {
      "time": { "en": "09:30 PM", "ar": "٠٩:٣٠ م" },
      "title": { "en": "First Dance", "ar": "الرقصة الأولى" },
      "description": { "en": "The couple's first dance together", "ar": "الرقصة الأولى للعروسين معاً" }
    },
    {
      "time": { "en": "10:00 PM", "ar": "١٠:٠٠ م" },
      "title": { "en": "Open Celebration", "ar": "احتفال مفتوح" },
      "description": { "en": "Music, dancing, and joyful moments", "ar": "موسيقى، رقص، ولحظات سعيدة" }
    }
  ],
  dressCode: {
    enabled: true,
    title: { "en": "Dress Code", "ar": "قواعد اللباس" },
    value: { "en": "Formal Elegant", "ar": "ملابس رسمية أنيقة" },
    note: {
      "en": "Soft pastel shades and elegant evening wear are warmly welcomed.",
      "ar": "نرحب جداً بالألوان الهادئة وملابس السهرة الأنيقة."
    }
  },
  rsvp: {
    enabled: true,
    title: { "en": "RSVP", "ar": "تأكيد الحضور" },
    buttonText: { "en": "Confirm via WhatsApp", "ar": "تأكيد عبر واتساب" },
    whatsappNumber: "+201001234567",
    whatsappMessage: {
      "en": "Hello, I would like to confirm my attendance for Omar and Farah's wedding.",
      "ar": "مرحباً، أود تأكيد حضوري لحفل زفاف عمر وفرح."
    }
  },
  theme: {
    primaryColor: "#2D0A14",
    secondaryColor: "#D4AF37",
    backgroundColor: "#2D0A14",
    accentColor: "#FFF8F3",
    textColor: "#FFF8F3"
  },
  hero: {
    backgroundImage: "/images/hero-bg.jpg",
    subtitle: {
      en: "We invite you to celebrate our wedding day",
      ar: "نتشرف بدعوتكم للاحتفال بيوم زفافنا"
    },
    buttonText: {
      en: "Open Invitation",
      ar: "افتح الدعوة"
    }
  }
};
