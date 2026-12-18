// Add a language only once its texts exist in both the app and the server.
export const APP_LANGUAGES = ["en", "es", "pt-BR", "de", "fr", "it", "ja", "ko"] as const;

export type AppLanguage = (typeof APP_LANGUAGES)[number];

export function isAppLanguage(value: unknown): value is AppLanguage {
  return typeof value === "string" && (APP_LANGUAGES as readonly string[]).includes(value);
}
