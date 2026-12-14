import type { CalendarEvent } from "./calendar.js";
import type { TiptapNode } from "./http.js";

export const PROTOCOL_VERSION = "2026-04-01";
export const WEBSOCKET_PATH = "/ws";

export const CLIENT_MESSAGE_TYPES = {
  SESSION_START: "session:start",
  TRANSCRIPT_PARTICIPANT_INGEST: "transcript_participant_ingest",
  TRANSCRIPT_INGEST_PARTIAL: "transcript_ingest:partial",
  TRANSCRIPT_INGEST_FINAL: "transcript_ingest:final",
  SESSION_STOP: "session:stop",
  SESSION_PING: "session:ping",
  SESSION_RESUME: "session:resume"
} as const;

export const SERVER_MESSAGE_TYPES = {
  SESSION_STARTED: "session:started",
  TRANSCRIPT_FINAL: "transcript:final",
  QUALIFICATION_STATE: "qualification:state",
  SESSION_ERROR: "session:error",
  SESSION_ENDED: "session:ended",
  SESSION_ARTIFACT_STATUS: "session:artifact_status",
  SESSION_PONG: "session:pong",
  MEETING_SHARED: "meeting:shared",
  FOLDER_ADDED: "folder:added",
  TEMPLATE_ADDED: "template:added"
} as const;

export const CAPTURE_TRANSPORTS = {
  RECALL_DESKTOP_SDK: "recall_desktop_sdk"
} as const;

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export interface SessionStartMessage {
  type: typeof CLIENT_MESSAGE_TYPES.SESSION_START;
  sessionId: string;
  startedAt: string;
  captureConfig: CaptureConfig;
  calendarContext?: CalendarEvent | null;
  timeZone?: string;
}

export interface RecallDesktopSdkCaptureConfig {
  transport: typeof CAPTURE_TRANSPORTS.RECALL_DESKTOP_SDK;
}

export type CaptureConfig = RecallDesktopSdkCaptureConfig;
export type CaptureTransport =
  (typeof CAPTURE_TRANSPORTS)[keyof typeof CAPTURE_TRANSPORTS];

export interface SessionStopMessage {
  type: typeof CLIENT_MESSAGE_TYPES.SESSION_STOP;
  sessionId: string;
  endedAt: string;
  reason?: string;
}

export interface SessionPingMessage {
  type: typeof CLIENT_MESSAGE_TYPES.SESSION_PING;
  sessionId?: string;
  sentAt: string;
}

export interface SessionResumeMessage {
  type: typeof CLIENT_MESSAGE_TYPES.SESSION_RESUME;
  sessionId: string;
  resumedAt: string;
}

export interface TranscriptSpeakerMetadata {
  email?: string | null;
  id: string;
  isHost?: boolean;
  name?: string | null;
  platform?: string | null;
  extraData?: Record<string, unknown> | null;
}

export type RecallParticipantMetadata = TranscriptSpeakerMetadata;

export interface TranscriptWord {
  endRelativeSeconds?: number | null;
  startRelativeSeconds?: number | null;
  text: string;
}

export interface TranscriptProviderMetadata {
  eventType: string;
  name: "recall";
  rawPayload?: Record<string, unknown> | null;
}

interface TranscriptMessageBase {
  eventId: string;
  languageCode?: string | null;
  provider?: TranscriptProviderMetadata | null;
  providerTranscriptId?: string | null;
  receivedAt: string;
  segmentEndNs?: string;
  segmentStartNs?: string;
  speaker?: TranscriptSpeakerMetadata | null;
  source: TranscriptSource;
  text: string;
  words?: TranscriptWord[];
}

interface TranscriptIngestMessageBase extends TranscriptMessageBase {
  sessionId: string;
}

export interface TranscriptIngestPartialMessage
  extends TranscriptIngestMessageBase {
  type: typeof CLIENT_MESSAGE_TYPES.TRANSCRIPT_INGEST_PARTIAL;
}

export interface TranscriptIngestFinalMessage
  extends TranscriptIngestMessageBase {
  type: typeof CLIENT_MESSAGE_TYPES.TRANSCRIPT_INGEST_FINAL;
}

export interface TranscriptParticipantIngestMessage {
  type: typeof CLIENT_MESSAGE_TYPES.TRANSCRIPT_PARTICIPANT_INGEST;
  eventId: string;
  participant: TranscriptSpeakerMetadata;
  present: boolean;
  provider?: TranscriptProviderMetadata | null;
  receivedAt: string;
  sessionId: string;
}

export type CopilotIntent = "ask" | "help";

// Frames over the WS server's 512KiB maxPayload close the whole connection (1009): keep well under it.
export const COPILOT_PROMPT_IMAGE_MAX_BASE64_CHARS = 400_000;

export interface CopilotPromptImage {
  mediaType: "image/jpeg";
  base64: string;
}

export type ClientMessage =
  | SessionStartMessage
  | TranscriptParticipantIngestMessage
  | TranscriptIngestPartialMessage
  | TranscriptIngestFinalMessage
  | SessionStopMessage
  | SessionPingMessage
  | SessionResumeMessage;

export interface SessionStartedMessage {
  type: typeof SERVER_MESSAGE_TYPES.SESSION_STARTED;
  sessionId: string;
  startedAt: string;
  protocolVersion: typeof PROTOCOL_VERSION;
}

export interface TranscriptFinalMessage extends TranscriptMessageBase {
  type: typeof SERVER_MESSAGE_TYPES.TRANSCRIPT_FINAL;
  sessionId: string;
  segmentIndex: number;
}

export type TranscriptSource = "input_audio" | "model_response";

export type QualificationFieldStatus =
  | "missing"
  | "partial"
  | "confirmed"
  | "not_applicable";

export interface CopilotNotesEditChange {
  path: number[] | null;
  matchNode: TiptapNode | null;
  // null = keep the block, [] = delete it, nodes = replace it.
  replaceWith: TiptapNode[] | null;
  insertAfter: TiptapNode[];
}

export interface QualificationFieldEvidence {
  snapshotId: string;
  segmentIndex: number;
  speakerLabel: string | null;
  speakerId?: string | null;
  quote: string;
  receivedAt: string;
}

export interface QualificationFieldState {
  fieldId: string;
  question: string;
  value: string;
  status: QualificationFieldStatus;
  evidence: QualificationFieldEvidence[];
  lastUpdatedAt: string | null;
  // Missing means "ai": older records have no origin.
  origin?: "ai" | "user";
}

export interface QualificationStateMessage {
  type: typeof SERVER_MESSAGE_TYPES.QUALIFICATION_STATE;
  sessionId: string;
  updatedAt: string;
  version: number;
  source: "primary" | "initialize";
  fields: QualificationFieldState[];
}

export interface SessionErrorMessage {
  type: typeof SERVER_MESSAGE_TYPES.SESSION_ERROR;
  sessionId?: string;
  code:
    | "invalid_message"
    | "rate_limit_exceeded"
    | "session_conflict"
    | "session_evicted"
    | "no_active_session"
    | "resume_unavailable"
    | "unsupported_message"
    | "update_required"
    | "recording_minutes_used_up";
  message: string;
}

export type SessionArtifactKind = "filled_template";

export interface SessionArtifactRef {
  artifactId: string;
  kind: SessionArtifactKind;
  fileName: string;
}

export interface SessionEndedMessage {
  type: typeof SERVER_MESSAGE_TYPES.SESSION_ENDED;
  sessionId: string;
  endedAt: string;
  reason: "client_stop" | "socket_closed";
  templateArtifactStatus?: "not_requested" | "pending" | "ready" | "failed";
  artifacts?: SessionArtifactRef[];
}

export interface SessionArtifactStatusMessage {
  type: typeof SERVER_MESSAGE_TYPES.SESSION_ARTIFACT_STATUS;
  sessionId: string;
  occurredAt: string;
  status: "pending" | "values_ready" | "ready" | "failed";
  artifact?: SessionArtifactRef;
  message?: string;
}

export interface SessionPongMessage {
  type: typeof SERVER_MESSAGE_TYPES.SESSION_PONG;
  sessionId?: string;
  receivedAt: string;
}

export interface MeetingSharedMessage {
  type: typeof SERVER_MESSAGE_TYPES.MEETING_SHARED;
  sessionId: string;
  organizationId: string;
  title: string;
  sharedBy: { name: string | null; email?: string | null };
  note: string | null;
  sharedAt: string;
}

export interface FolderAddedMessage {
  type: typeof SERVER_MESSAGE_TYPES.FOLDER_ADDED;
  organizationId: string;
  folderId: string;
}

export interface TemplateAddedMessage {
  type: typeof SERVER_MESSAGE_TYPES.TEMPLATE_ADDED;
  organizationId: string | null;
  templateId: string;
}

export type ServerMessage =
  | SessionStartedMessage
  | TranscriptFinalMessage
  | QualificationStateMessage
  | SessionErrorMessage
  | SessionEndedMessage
  | SessionArtifactStatusMessage
  | SessionPongMessage
  | MeetingSharedMessage
  | FolderAddedMessage
  | TemplateAddedMessage;

export function isClientMessage(value: unknown): value is ClientMessage {
  if (!isRecord(value) || typeof value.type !== "string") {
    return false;
  }

  switch (value.type) {
    case CLIENT_MESSAGE_TYPES.SESSION_START:
      return isTimestampedSessionMessage(value, "startedAt");
    case CLIENT_MESSAGE_TYPES.TRANSCRIPT_PARTICIPANT_INGEST:
      return isTranscriptParticipantIngestMessage(value);
    case CLIENT_MESSAGE_TYPES.TRANSCRIPT_INGEST_PARTIAL:
    case CLIENT_MESSAGE_TYPES.TRANSCRIPT_INGEST_FINAL:
      return isTranscriptIngestMessage(value);
    case CLIENT_MESSAGE_TYPES.SESSION_STOP:
      return isTimestampedSessionMessage(value, "endedAt");
    case CLIENT_MESSAGE_TYPES.SESSION_PING:
      return isSessionPingMessage(value);
    case CLIENT_MESSAGE_TYPES.SESSION_RESUME:
      return isTimestampedSessionMessage(value, "resumedAt");
    default:
      return false;
  }
}

function isSessionPingMessage(value: Record<string, unknown>): boolean {
  if (typeof value.sentAt !== "string") {
    return false;
  }
  return value.sessionId === undefined || isUuidString(value.sessionId);
}

function isTimestampedSessionMessage(
  value: Record<string, unknown>,
  timeKey: "startedAt" | "endedAt" | "sentAt" | "resumedAt"
): boolean {
  if (!isUuidString(value.sessionId) || typeof value[timeKey] !== "string") {
    return false;
  }

  if (timeKey === "startedAt") {
    return (
      isCaptureConfig(value.captureConfig) &&
      isOptionalCalendarContext(value.calendarContext) &&
      isOptionalTimeZone(value.timeZone)
    );
  }

  return true;
}

// Don't validate IANA here: a wrong guess would reject the whole session start.
function isOptionalTimeZone(value: unknown): boolean {
  return (
    value === undefined ||
    (typeof value === "string" &&
      value.trim().length > 0 &&
      value.length <= 64)
  );
}

function isCaptureConfig(value: unknown): value is CaptureConfig {
  return (
    isRecord(value) &&
    value.transport === CAPTURE_TRANSPORTS.RECALL_DESKTOP_SDK &&
    Object.keys(value).length === 1
  );
}

function isOptionalCalendarContext(
  value: unknown
): value is CalendarEvent | null | undefined {
  return (
    typeof value === "undefined" || value === null || isCalendarEvent(value)
  );
}

export function isCalendarEvent(value: unknown): value is CalendarEvent {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    value.id.trim().length > 0 &&
    isCalendarEventSource(value.source) &&
    (value.title === null ||
      (typeof value.title === "string" && value.title.trim().length > 0)) &&
    typeof value.startsAt === "string" &&
    value.startsAt.trim().length > 0 &&
    typeof value.endsAt === "string" &&
    value.endsAt.trim().length > 0 &&
    (value.timeZone === null ||
      (typeof value.timeZone === "string" &&
        value.timeZone.trim().length > 0)) &&
    Array.isArray(value.attendees) &&
    value.attendees.every(isCalendarAttendeePreview)
  );
}

function isCalendarAttendeePreview(value: unknown): boolean {
  return (
    isRecord(value) &&
    (value.displayName === null ||
      (typeof value.displayName === "string" &&
        value.displayName.trim().length > 0)) &&
    (value.email === null ||
      (typeof value.email === "string" && value.email.trim().length > 0))
  );
}

function isCalendarEventSource(value: unknown): boolean {
  return value === "google" || value === "microsoft" || value === "manual";
}

export function isCopilotPromptImage(value: unknown): value is CopilotPromptImage {
  return (
    isRecord(value) &&
    value.mediaType === "image/jpeg" &&
    typeof value.base64 === "string" &&
    value.base64.length > 0 &&
    value.base64.length <= COPILOT_PROMPT_IMAGE_MAX_BASE64_CHARS &&
    /^[A-Za-z0-9+/]+={0,2}$/.test(value.base64)
  );
}

function isTranscriptIngestMessage(
  value: unknown
): value is TranscriptIngestFinalMessage | TranscriptIngestPartialMessage {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isUuidString(value.sessionId) &&
    typeof value.eventId === "string" &&
    value.eventId.trim().length > 0 &&
    typeof value.receivedAt === "string" &&
    value.receivedAt.trim().length > 0 &&
    isTranscriptSource(value.source) &&
    typeof value.text === "string" &&
    value.text.trim().length > 0 &&
    isOptionalTimelineNs(value.segmentStartNs) &&
    isOptionalTimelineNs(value.segmentEndNs) &&
    isOptionalTranscriptSpeakerMetadata(value.speaker) &&
    isOptionalTranscriptWords(value.words) &&
    isOptionalTranscriptLanguageCode(value.languageCode) &&
    isOptionalTranscriptProviderMetadata(value.provider)
  );
}

function isTranscriptParticipantIngestMessage(
  value: unknown
): value is TranscriptParticipantIngestMessage {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isUuidString(value.sessionId) &&
    typeof value.eventId === "string" &&
    value.eventId.trim().length > 0 &&
    typeof value.receivedAt === "string" &&
    value.receivedAt.trim().length > 0 &&
    isTranscriptSpeakerMetadata(value.participant) &&
    typeof value.present === "boolean" &&
    isOptionalTranscriptProviderMetadata(value.provider)
  );
}


function isOptionalTranscriptSpeakerMetadata(
  value: unknown
): value is TranscriptSpeakerMetadata | null | undefined {
  return (
    typeof value === "undefined" ||
    value === null ||
    isTranscriptSpeakerMetadata(value)
  );
}

function isTranscriptSpeakerMetadata(
  value: unknown
): value is TranscriptSpeakerMetadata {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    value.id.trim().length > 0 &&
    (typeof value.name === "undefined" ||
      value.name === null ||
      (typeof value.name === "string" && value.name.trim().length > 0)) &&
    (typeof value.email === "undefined" ||
      value.email === null ||
      (typeof value.email === "string" && value.email.trim().length > 0)) &&
    (typeof value.platform === "undefined" ||
      value.platform === null ||
      (typeof value.platform === "string" &&
        value.platform.trim().length > 0)) &&
    (typeof value.isHost === "undefined" || typeof value.isHost === "boolean") &&
    (typeof value.extraData === "undefined" ||
      value.extraData === null ||
      isRecord(value.extraData))
  );
}

function isTranscriptSource(value: unknown): value is TranscriptSource {
  return value === "input_audio" || value === "model_response";
}

function isOptionalTranscriptWords(value: unknown): value is TranscriptWord[] | undefined {
  return typeof value === "undefined" || (Array.isArray(value) && value.every(isTranscriptWord));
}

function isTranscriptWord(value: unknown): value is TranscriptWord {
  return (
    isRecord(value) &&
    typeof value.text === "string" &&
    value.text.trim().length > 0 &&
    isOptionalFiniteNumber(value.startRelativeSeconds) &&
    isOptionalFiniteNumber(value.endRelativeSeconds)
  );
}

function isOptionalTranscriptLanguageCode(
  value: unknown
): value is string | null | undefined {
  return (
    typeof value === "undefined" ||
    value === null ||
    (typeof value === "string" && value.trim().length > 0)
  );
}

function isOptionalTranscriptProviderMetadata(
  value: unknown
): value is TranscriptProviderMetadata | null | undefined {
  return (
    typeof value === "undefined" ||
    value === null ||
    isTranscriptProviderMetadata(value)
  );
}

function isTranscriptProviderMetadata(
  value: unknown
): value is TranscriptProviderMetadata {
  return (
    isRecord(value) &&
    value.name === "recall" &&
    typeof value.eventType === "string" &&
    value.eventType.trim().length > 0 &&
    (typeof value.rawPayload === "undefined" ||
      value.rawPayload === null ||
      isRecord(value.rawPayload))
  );
}

function isOptionalFiniteNumber(value: unknown): boolean {
  return (
    typeof value === "undefined" ||
    value === null ||
    (typeof value === "number" && Number.isFinite(value))
  );
}

function isOptionalTimelineNs(value: unknown): boolean {
  return (
    typeof value === "undefined" ||
    (typeof value === "string" && /^\d+$/.test(value))
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isUuidString(value: unknown): value is string {
  if (typeof value !== "string") {
    return false;
  }

  return UUID_PATTERN.test(value.trim());
}
