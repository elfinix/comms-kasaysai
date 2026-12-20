import { en, type TranslationDictionary } from "./en";
import { fil } from "./fil";
import type { Language, LocalizedText } from "../types";

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en,
  fil,
};

export function pickText(text: LocalizedText, language: Language): string {
  return text[language] || text.en;
}
