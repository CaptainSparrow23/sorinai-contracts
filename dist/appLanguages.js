// Add a language only once its texts exist in both the app and the server.
export const APP_LANGUAGES = ["en", "es", "pt-BR", "de", "fr", "it", "ja", "ko"];
export function isAppLanguage(value) {
    return typeof value === "string" && APP_LANGUAGES.includes(value);
}
