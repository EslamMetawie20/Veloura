import { InvitationConfig } from "../../types/invitation";
import { demoInvite } from "./demo";

export const yousefMalakInvite: InvitationConfig = {
  ...demoInvite,
  slug: "yousef-malak",
  couple: {
    groomName: "Yousef",
    brideName: "Malak",
    displayName: {
      en: "Yousef & Malak",
      ar: "يوسف و ملك"
    }
  }
};
