import { InvitationConfig } from "../../types/invitation";

export const malakAbdallaInvite: InvitationConfig = {
  slug: "malak-abdalla-2026",
  template: "romantic-scratch",
  defaultLanguage: "en",
  direction: { en: "ltr", ar: "rtl" },
  couple: {
    groomName: "Abdalla",
    brideName: "Malak",
    displayName: { en: "Malak & Abdalla", ar: "ملاك و عبدالله" },
  },
  event: {
    type: { en: "Wedding", ar: "حفل زفاف" },
    date: "24.5.2026",
    day: { en: "Sunday", ar: "الأحد" },
    time: { en: "6:00 PM", ar: "6:00 مساءً" },
    countdownTarget: "2026-05-24T18:00:00",
  },
  venue: {
    name: { en: "Luxury Hotel", ar: "فندق فاخر" },
    addressLine1: { en: "Main Ballroom", ar: "القاعة الرئيسية" },
    addressLine2: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
    googleMapsUrl: "https://maps.google.com",
  },
  welcomeText: {
    en: "We are delighted to invite you to celebrate our love.",
    ar: "يسعدنا دعوتكم لمشاركتنا فرحة زفافنا.",
  },
  storyText: { en: "", ar: "" },
  timeline: [],
  dressCode: {
    enabled: true,
    title: { en: "Dress Code", ar: "قواعد اللباس" },
    value: { en: "Formal", ar: "رسمي" },
    note: { en: "Black Tie", ar: "ربطة عنق سوداء" },
  },
  rsvp: {
    enabled: true,
    title: { en: "RSVP", ar: "تأكيد الحضور" },
    buttonText: { en: "Confirm Attendance", ar: "تأكيد الحضور" },
    whatsappNumber: "201000000000",
    whatsappMessage: {
      en: "Hi Malak & Abdalla, I would love to attend your wedding!",
      ar: "مرحباً ملاك وعبدالله، يسعدني حضور حفل زفافكم!",
    },
  },
  theme: {
    primaryColor: "#D4AF37",
    secondaryColor: "#2D0A14",
    backgroundColor: "#FFFDF9",
    accentColor: "#F1D382",
    textColor: "#333333",
  },
  hero: {
    backgroundImage: "",
    subtitle: { en: "Save the Date", ar: "احفظ التاريخ" },
    buttonText: { en: "Open Invitation", ar: "افتح الدعوة" },
  },
};
