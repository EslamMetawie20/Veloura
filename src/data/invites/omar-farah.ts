import { InvitationConfig } from "../../types/invitation";
import { demoInvite } from "./demo";

export const omarFarahInvite: InvitationConfig = {
  ...demoInvite,
  slug: "omar-farah",
  couple: {
    groomName: "Omar",
    brideName: "Farah",
    displayName: {
      en: "Omar & Farah",
      ar: "عمر و فرح"
    }
  }
};
