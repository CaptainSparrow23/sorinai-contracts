// ー is listed by hand: its script is Common, so neither kana Script class matches it.
const HAN_OR_KANA = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u30fc]/u;
const HAN_OR_KANA_ALL = new RegExp(HAN_OR_KANA.source, "gu");

export function hasHanOrKana(text: string): boolean {
  return HAN_OR_KANA.test(text);
}

export function countHanOrKana(text: string): number {
  return text.match(HAN_OR_KANA_ALL)?.length ?? 0;
}

const HANGUL_ALL = /\p{Script=Hangul}/gu;

export function hasHangul(text: string): boolean {
  return /\p{Script=Hangul}/u.test(text);
}

export function countHangul(text: string): number {
  return text.match(HANGUL_ALL)?.length ?? 0;
}

const NO_SPACE_SCRIPT =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u3000-\u303f\u30a0-\u30ff\uff00-\uffef]/u;

function isNoSpaceScript(char: string): boolean {
  return NO_SPACE_SCRIPT.test(char);
}

function isSpacedLetter(char: string): boolean {
  return /\p{L}/u.test(char) && !isNoSpaceScript(char);
}

export function wordGap(before: string, after: string): "" | " " {
  const left = Array.from(before).at(-1) ?? "";
  const right = Array.from(after)[0] ?? "";
  if (!left || !right) return "";
  if (isNoSpaceScript(left)) return isSpacedLetter(right) ? " " : "";
  if (isNoSpaceScript(right)) return isSpacedLetter(left) ? " " : "";
  return " ";
}

export function joinTranscriptWords(texts: readonly string[]): string {
  let line = "";
  for (const raw of texts) {
    const word = raw.trim();
    if (word) line += wordGap(line, word) + word;
  }
  return line;
}

// One character for one: match offsets in the folded text must line up with the original.
export function foldWidth(text: string): string {
  return text.replace(/[\uff01-\uff5e\u3000]/g, (char) =>
    char === "\u3000" ? " " : String.fromCharCode(char.charCodeAt(0) - 0xfee0)
  );
}
