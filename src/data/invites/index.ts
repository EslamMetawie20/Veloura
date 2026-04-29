import { InvitationConfig } from "../../types/invitation";
import { demoInvite } from "./demo";
import { omarFarahInvite } from "./omar-farah";
import { yousefMalakInvite } from "./yousef-malak";
import { malakAbdallaInvite } from "./malak-abdalla";

export const invites: Record<string, InvitationConfig> = {
  "demo": demoInvite,
  "omar-farah": omarFarahInvite,
  "yousef-malak": yousefMalakInvite,
  "malak-abdalla-2026": malakAbdallaInvite,
};
