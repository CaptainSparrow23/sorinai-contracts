export const SHARED_NOTES_PATTERNS = ["none", "grain", "dots"] as const;
export type SharedNotesPattern = (typeof SHARED_NOTES_PATTERNS)[number];

export const SHARED_NOTES_BACKGROUNDS = [
  "paper",
  "beige",
  "sand",
  "grey",
  "blue",
  "sage",
  "blush"
] as const;
export type SharedNotesBackground = (typeof SHARED_NOTES_BACKGROUNDS)[number];

export const SHARE_SCOPES = ["notes", "qualification", "both"] as const;
export type ShareScope = (typeof SHARE_SCOPES)[number];

export const DEFAULT_SHARED_NOTES_PATTERN: SharedNotesPattern = "none";
export const DEFAULT_SHARED_NOTES_BACKGROUND: SharedNotesBackground = "paper";
export const DEFAULT_SHARE_SCOPE: ShareScope = "notes";

export function coerceSharedNotesPattern(value: unknown): SharedNotesPattern {
  return SHARED_NOTES_PATTERNS.includes(value as SharedNotesPattern)
    ? (value as SharedNotesPattern)
    : DEFAULT_SHARED_NOTES_PATTERN;
}

export function coerceSharedNotesBackground(
  value: unknown
): SharedNotesBackground {
  return SHARED_NOTES_BACKGROUNDS.includes(value as SharedNotesBackground)
    ? (value as SharedNotesBackground)
    : DEFAULT_SHARED_NOTES_BACKGROUND;
}

export function coerceShareScope(value: unknown): ShareScope {
  return SHARE_SCOPES.includes(value as ShareScope)
    ? (value as ShareScope)
    : DEFAULT_SHARE_SCOPE;
}
