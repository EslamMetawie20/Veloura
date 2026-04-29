import { ArabicRoyalTemplate } from "./ArabicRoyal/ArabicRoyalTemplate";
import { ModernLuxuryTemplate } from "./ModernLuxury/ModernLuxuryTemplate";
import { FloralSoftTemplate } from "./FloralSoft/FloralSoftTemplate";
import { RomanticScratchTemplate } from "./RomanticScratch/RomanticScratchTemplate";
import { InvitationTemplateId } from "../types/invitation";

export const templates: Record<InvitationTemplateId, React.FC<{ config: any }>> = {
  "arabic-royal": ArabicRoyalTemplate,
  "modern-luxury": ModernLuxuryTemplate,
  "floral-soft": FloralSoftTemplate,
  "romantic-scratch": RomanticScratchTemplate,
};
