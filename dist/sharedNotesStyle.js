export const SHARED_NOTES_PATTERNS = ["none", "grain", "dots"];
export const SHARED_NOTES_BACKGROUNDS = [
    "paper",
    "beige",
    "sand",
    "grey",
    "blue",
    "sage",
    "blush"
];
export const SHARE_SCOPES = ["notes", "qualification", "both"];
export const DEFAULT_SHARED_NOTES_PATTERN = "none";
export const DEFAULT_SHARED_NOTES_BACKGROUND = "paper";
export const DEFAULT_SHARE_SCOPE = "notes";
export function coerceSharedNotesPattern(value) {
    return SHARED_NOTES_PATTERNS.includes(value)
        ? value
        : DEFAULT_SHARED_NOTES_PATTERN;
}
export function coerceSharedNotesBackground(value) {
    return SHARED_NOTES_BACKGROUNDS.includes(value)
        ? value
        : DEFAULT_SHARED_NOTES_BACKGROUND;
}
export function coerceShareScope(value) {
    return SHARE_SCOPES.includes(value)
        ? value
        : DEFAULT_SHARE_SCOPE;
}
