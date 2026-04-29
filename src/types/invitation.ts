export type InvitationTemplateId = "arabic-royal" | "modern-luxury" | "floral-soft" | "romantic-scratch";

export interface MultiLang<T = string> {
  en: T;
  ar: T;
}

export interface TimelineItem {
  time: MultiLang;
  title: MultiLang;
  description: MultiLang;
}

export interface InvitationConfig {
  slug: string;
  template: InvitationTemplateId;
  defaultLanguage: "en" | "ar";
  direction: MultiLang<"ltr" | "rtl">;
  couple: {
    groomName: string;
    brideName: string;
    displayName: MultiLang;
  };
  event: {
    type: MultiLang;
    date: string;
    day: MultiLang;
    time: MultiLang;
    countdownTarget: string;
  };
  venue: {
    name: MultiLang;
    addressLine1: MultiLang;
    addressLine2: MultiLang;
    googleMapsUrl: string;
  };
  welcomeText: MultiLang;
  storyText: MultiLang;
  timeline: TimelineItem[];
  dressCode: {
    enabled: boolean;
    title: MultiLang;
    value: MultiLang;
    note: MultiLang;
  };
  rsvp: {
    enabled: boolean;
    title: MultiLang;
    buttonText: MultiLang;
    whatsappNumber: string;
    whatsappMessage: MultiLang;
  };
  gallery?: {
    enabled: boolean;
    images: string[];
  };
  theme: {
    primaryColor: string;
    secondaryColor: string;
    backgroundColor: string;
    accentColor: string;
    textColor: string;
  };
  hero: {
    backgroundImage: string;
    subtitle: MultiLang;
    buttonText: MultiLang;
  };
}
