import type { TranscriptSpeakerMetadata } from "./ws.js";

export function speakerLabel(
  speaker: TranscriptSpeakerMetadata | null | undefined
): string | null {
  if (!speaker) {
    return null;
  }

  const name = typeof speaker.name === "string" ? speaker.name.trim() : "";
  if (name) {
    return name;
  }

  const email = typeof speaker.email === "string" ? speaker.email.trim() : "";
  if (email) {
    return email;
  }

  const id = typeof speaker.id === "string" ? speaker.id.trim() : "";
  return id || null;
}

// The server leaves labels out: its prompts are written for the English You/Them.
export function relabelSpeakerChannel(input: {
  speakerId: string | null | undefined;
  counterpartName: string | null;
  fallback: string | null;
  labels?: { you: string; them: string };
}): string | null {
  const channel = input.speakerId?.trim().toLowerCase();
  if (channel === "host") {
    return input.labels?.you ?? "You";
  }
  if (channel === "guest") {
    return input.counterpartName ?? input.labels?.them ?? "Them";
  }
  return input.fallback;
}

// Own-property read: a name like "constructor" must not return a prototype value.
export function renamedSpeaker(
  names: Record<string, string> | null | undefined,
  rawId: string | null | undefined,
  label: string | null | undefined
): string | null {
  if (!names) {
    return null;
  }
  const key = rawId?.trim() || label?.trim() || "";
  if (!key || !Object.prototype.hasOwnProperty.call(names, key)) {
    return null;
  }
  const name = names[key];
  return typeof name === "string" && name.length > 0 ? name : null;
}

// Names land inside "[seg:N | name | time]" lines, so delimiters and control characters become spaces.
export function normalizeSpeakerName(raw: string | null | undefined): string | null {
  if (typeof raw !== "string") {
    return null;
  }
  const cleaned = raw
    .replace(/[\u0000-\u001f\u007f|[\]]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.length > 0 ? cleaned : null;
}
