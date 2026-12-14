export const REFERRAL_SOURCE_IDS = [
  "google",
  "ai_chat",
  "linkedin",
  "youtube",
  "instagram",
  "tiktok",
  "email",
  "friend",
  "other"
] as const;

export type ReferralSourceId = (typeof REFERRAL_SOURCE_IDS)[number];
