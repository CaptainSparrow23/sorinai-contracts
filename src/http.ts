import type {
  CopilotNotesEditChange,
  CopilotPromptImage,
  QualificationFieldState,
  QualificationFieldStatus,
  SessionArtifactKind,
  TranscriptProviderMetadata,
  TranscriptSpeakerMetadata,
  TranscriptWord
} from "./ws.js";
import type {
  CalendarEvent
} from "./calendar.js";
import type { AiModelId } from "./aiModels.js";
import type {
  SharedNotesBackground,
  SharedNotesPattern,
  ShareScope
} from "./sharedNotesStyle.js";
import { PROTOCOL_VERSION, WEBSOCKET_PATH } from "./ws.js";

export const HEALTH_PATH = "/health";
export const READY_PATH = "/ready";
export const ME_PATH = "/me";
export const ME_WELCOME_PATH = "/me/welcome";
export const ME_ONBOARDING_COMPLETE_PATH = "/me/onboarding/complete";
export const CALENDAR_PATH = "/calendar";
export const CALENDAR_MANUAL_EVENTS_PATH = "/calendar/manual-events";
export const CALENDAR_EVENTS_ALLOW_PARTIAL_PARAM = "allowPartial";
export const SESSIONS_PATH = "/sessions";
export const RECALL_SDK_UPLOAD_PATH = "/recall/sdk-upload";
export const RECALL_WEBHOOK_PATH = "/webhooks/recall";
export const SHARED_NOTES_PATH = "/shared-notes";

export interface HealthResponse {
  status: "ok";
  service: "recruitment-backend";
  protocolVersion: typeof PROTOCOL_VERSION;
  timestamp: string;
  uptimeSeconds: number;
  websocketPath: typeof WEBSOCKET_PATH;
}

export interface ReadinessResponse {
  status: "ready" | "not_ready";
  service: "recruitment-backend";
  timestamp: string;
  dependencies: {
    database: "ready" | "not_ready";
    objectStore: "ready" | "not_ready";
  };
}

export type SessionFinalizationStatus = "pending" | "ready" | "failed" | "draft";

export type TiptapNode = {
  type: string;
  attrs?: Record<string, unknown>;
  content?: unknown[];
  marks?: unknown[];
  text?: string;
};

export type TiptapDoc = {
  type: "doc";
  content?: unknown[];
};

export type NoteBlockEvidence = {
  segmentIndex: number;
  quote: string;
};

export const NOTE_EVIDENCE_ATTR = "evidence";

export interface SessionParticipant {
  id: string;
  name: string | null;
  email: string | null;
  // true means this is the user; false means not the user, or unknown.
  // Recall's is_host on supported-app calls is the platform host and is never copied here.
  isHost: boolean;
}

export interface SessionSummary {
  id: string;
  startedAt: string;
  endedAt: string;
  templateId: string | null;
  fieldCount: number;
  capturedFieldCount: number;
  counterpartName: string | null;
  meetingTitle: string | null;
  userMeetingTitle: string | null;
  userNotes: TiptapDoc | null;
  userNotesTidied: TiptapDoc | null;
  calendarEvent: CalendarEvent | null;
  createdAt: string;
  // Always null now (see folderIds); kept so released app builds still compile.
  folderId: string | null;
  folderIds?: string[];
  finalizationStatus?: SessionFinalizationStatus;
  finalizationErrorMessage?: string | null;
  // Includes the automatic render, unlike SessionDetail.activeFillJob: the difference is deliberate.
  // Sent as false, not omitted: it must overwrite a cached true in localStorage.
  hasLiveFillJob?: boolean;
  participants?: SessionParticipant[];
  access?: "owner" | "viewer";
  owner?: { name: string | null };
  face?: MeetingFace | null;
}

export interface MeetingFace {
  name: string;
  photoUrl: string | null;
}

export interface SessionDetail {
  id: string;
  startedAt: string;
  endedAt: string;
  templateId: string | null;
  templateHasDocument?: boolean;
  templateDocumentFormat?: "pdf" | "docx" | null;
  qualificationState: QualificationFieldState[];
  counterpartName: string | null;
  meetingTitle: string | null;
  userMeetingTitle: string | null;
  userNotes: TiptapDoc | null;
  userNotesTidied: TiptapDoc | null;
  userNotesUpdatedAt: string | null;
  userNotesTidiedAt: string | null;
  calendarEvent: CalendarEvent | null;
  artifacts: SessionArtifactDetail[];
  qualificationStates: QualificationStateSummary[];
  createdAt: string;
  folderId: string | null;
  folderIds?: string[];
  finalizationStatus?: SessionFinalizationStatus;
  finalizationErrorMessage?: string | null;
  inPerson?: boolean;
  documentRenderFailed?: boolean;
  hasRecording?: boolean;
  // User-started jobs only: the automatic render here would lock the sheet after every call.
  activeFillJob?: { jobId: string; startedAt: string } | null;
  isManualAudio: boolean;
  participants?: SessionParticipant[];
  speakerNames?: Record<string, string>;
  access?: "owner" | "viewer";
  owner?: { name: string | null };
  savedPeople?: SavedPerson[];
  peopleAnswer?: { chatSessionId: string; messageId: string } | null;
}

export const USER_MEETING_TITLE_MAX_LENGTH = 200;

export interface RenameSessionRequest {
  userMeetingTitle: string | null;
}

export interface RenameSessionResponse {
  userMeetingTitle: string | null;
}

export const SPEAKER_NAME_MAX_LENGTH = 100;

export interface RenameSpeakerRequest {
  speakerId: string;
  name: string | null;
}

export interface RenameSpeakerResponse {
  speakerNames: Record<string, string>;
}

export const USER_NOTES_MAX_BYTES = 256 * 1024;

export interface UpdateSessionNotesRequest {
  userNotes?: TiptapDoc | null;
  userNotesTidied?: TiptapDoc | null;
}

export interface UpdateSessionNotesResponse {
  userNotes: TiptapDoc | null;
  userNotesTidied: TiptapDoc | null;
}

export interface CreateSessionNoteRequest {
  calendarEvent?: CalendarEvent | null;
  inPerson?: boolean;
  timeZone?: string;
}

export interface CreateSessionShareLinkRequest {
  pattern?: SharedNotesPattern;
  background?: SharedNotesBackground;
  scope?: ShareScope;
}

export interface CreateSessionShareLinkResponse {
  shareUrl: string;
  shareToken: string;
  createdAt: string;
  expiresAt: string | null;
  pattern: SharedNotesPattern;
  background: SharedNotesBackground;
  scope: ShareScope;
}

// null, not a 404, when there is no link: the client throws on any non-2xx.
export interface GetSessionShareLinkResponse {
  shareLink: CreateSessionShareLinkResponse | null;
}

export interface RevokeSessionShareLinkResponse {
  revoked: boolean;
}

// Public page: never add evidence, origin or ids here; they would leak transcript quotes.
export interface SharedQualificationField {
  question: string;
  value: string;
  status?: QualificationFieldStatus;
}

export interface SharedNotesResponse {
  title: string;
  markdown: string;
  createdAt: string;
  pattern: SharedNotesPattern;
  background: SharedNotesBackground;
  qualification?: SharedQualificationField[];
}

export const QUALIFICATION_FIELD_VALUE_MAX_LENGTH = 4000;

export interface UpdateQualificationFieldRequest {
  value: string;
  status?: QualificationFieldStatus;
}

export interface UpdateQualificationFieldResponse {
  field: QualificationFieldState;
}

export interface RestoreQualificationFieldsRequest {
  fields: QualificationFieldState[];
}

export interface RestoreQualificationFieldsResponse {
  fields: QualificationFieldState[];
}

export interface QualificationStateSummary {
  templateId: string | null;
  capturedFieldCount: number;
  totalFieldCount: number;
  updatedAt: string;
}

export interface SwitchSessionTemplateRequest {
  templateId: string | null;
  regenerate?: boolean;
}

export type SwitchSessionTemplateResponse =
  | {
      status: "activated";
      templateId: string | null;
      artifact: SessionArtifactDetail | null;
    }
  | { status: "pending"; job: SessionTemplateFillJobDetail };

export interface RefillTemplateDocumentResponse {
  job: SessionTemplateFillJobDetail;
}

export interface SessionArtifactDetail {
  artifactId: string;
  kind: SessionArtifactKind;
  fileName: string;
  contentType: string;
  createdAt: string;
  templateId: string | null;
}

export type SessionTemplateFillJobStatus =
  | "pending"
  | "processing"
  | "completed"
  | "failed";

export interface SessionTemplateFillJobDetail {
  jobId: string;
  sessionId: string;
  templateId: string;
  status: SessionTemplateFillJobStatus;
  // "failed" is a retry state, not an outcome: the job is final only once attemptCount reaches the cap.
  attemptCount: number;
  createdAt: string;
  updatedAt: string;
  artifact: SessionArtifactDetail | null;
  errorMessage: string | null;
}

export interface SessionTranscriptEntry {
  eventId?: string;
  languageCode?: string | null;
  provider?: TranscriptProviderMetadata | null;
  providerTranscriptId?: string | null;
  receivedAt: string;
  role?: "user" | "counterpart";
  segmentEndNs?: string;
  segmentIndex: number;
  segmentStartNs?: string;
  speaker?: TranscriptSpeakerMetadata | null;
  text: string;
  words?: TranscriptWord[];
}

export interface UserProfile {
  actorId: string;
  email: string | null;
  fullName: string | null;
  pictureUrl: string | null;
  sendFollowUpEmails: boolean;
  hideInCallFromScreenShare: boolean;
  onboardingCompletedAt: string | null;
  userContext: string | null;
  // A plain string, not the role union: older apps must still parse roles added after they shipped.
  userRole: string | null;
  referralSource?: string | null;
  workspaceId?: string | null;
  defaultWorkspaceId?: string | null;
}

export interface SyncProfileRequest {
  email: string | null;
  fullName: string | null;
  pictureUrl: string | null;
  // A plain string, like userRole: the server keeps it only if it knows it.
  language?: string;
}

export interface UpdateProfilePreferencesRequest {
  sendFollowUpEmails?: boolean;
  hideInCallFromScreenShare?: boolean;
  userContext?: string | null;
  userRole?: string | null;
  referralSource?: string | null;
}

export interface SessionListResponse {
  sessions: SessionSummary[];
}

export interface SessionDetailResponse {
  session: SessionDetail;
}

export interface SessionTranscriptResponse {
  entries: SessionTranscriptEntry[];
}

export interface SessionMediaResponse {
  video: { url: string } | null;
  audio: { url: string } | null;
  processing?: boolean;
}

export const WORKSPACE_MEMBERS_PATH = "/workspace/members";
export const SHARED_WITH_ME_PATH = "/shared-with-me";
export const MEETING_SHARE_NOTE_MAX_LENGTH = 500;
export const MEETING_SHARE_MAX_RECIPIENTS = 50;
export const MEETING_SHARE_EMAILS_PER_DAY = 20;
export const MEETING_SHARE_WAIT_DAYS = 90;

export interface WorkspaceMember {
  actorId: string;
  name: string | null;
  email: string | null;
  pictureUrl: string | null;
  isAdmin?: boolean;
}

export interface WorkspaceMembersResponse {
  members: WorkspaceMember[];
}

export interface ShareMeetingRequest {
  actorIds: string[];
  emails?: string[];
  note?: string | null;
}

export interface MeetingShareRecipient {
  actorId: string;
  sharedAt: string;
  email?: string;
  name?: string | null;
  pictureUrl?: string | null;
}

export interface MeetingSharesResponse {
  recipients: MeetingShareRecipient[];
}

export interface ShareLookupResponse {
  name: string | null;
  pictureUrl: string | null;
}

export interface SharedMeetingSummary {
  sessionId: string;
  title: string;
  startedAt: string;
  endedAt: string | null;
  sharedBy: { name: string | null; email?: string | null };
  note: string | null;
  sharedAt: string;
  unread: boolean;
  userNotes?: TiptapDoc | null;
  userNotesTidied?: TiptapDoc | null;
  folderId?: string | null;
  folderIds?: string[];
}

export interface SharedWithMeResponse {
  meetings: SharedMeetingSummary[];
}

export const NOTIFICATIONS_PATH = "/notifications";
export const NOTIFICATIONS_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;

export type AppNotification =
  | {
      kind: "added_to_folder";
      at: string;
      by: { actorId: string; name: string | null };
      folder: { id: string; name: string };
    }
  | {
      kind: "meeting_added";
      at: string;
      by: { actorId: string; name: string | null };
      folder: { id: string; name: string };
      meeting: { sessionId: string; title: string };
    }
  | {
      kind: "document_ready";
      at: string;
      meeting: { sessionId: string; title: string };
      template: { name: string };
    };

export interface NotificationsResponse {
  notifications: AppNotification[];
}

export const FOLDERS_PATH = "/folders";
export const FOLDER_NAME_MAX_LENGTH = 100;
// Holds a Lucide key or a legacy emoji; the cap must fit multi-codepoint emoji sequences.
export const FOLDER_ICON_MAX_LENGTH = 24;
export const FOLDER_COLOR_MAX_LENGTH = 9;
export const FOLDER_ICON_IMAGE_MAX_LENGTH = 200_000;

export const SESSIONS_FOLDER_QUERY_PARAM = "folderId";

export interface Folder {
  id: string;
  name: string;
  icon: string | null;
  iconImage: string | null;
  color: string | null;
  isDefault: boolean;
  position: number;
  createdAt: string;
  updatedAt: string;
  sessionCount?: number;
  isShared?: boolean;
  isOwn?: boolean;
  ownerId?: string;
  people?: string[];
}

export interface FolderListResponse {
  folders: Folder[];
}

export const FOLDER_PEOPLE_MAX = 200;

export interface SetFolderSharingRequest {
  isShared: false;
}

export interface SetFolderSharingResponse {
  folder: Folder | null;
}

export interface UpdateFolderPeopleRequest {
  add?: string[];
  remove?: string[];
}

export interface CreateFolderRequest {
  name: string;
  icon?: string | null;
  iconImage?: string | null;
  color?: string | null;
}

export interface CreateFolderResponse {
  folder: Folder;
}

export interface RenameFolderRequest {
  name: string;
  // Omit to leave unchanged; null clears. The same goes for iconImage and color.
  icon?: string | null;
  iconImage?: string | null;
  color?: string | null;
}

export interface RenameFolderResponse {
  folder: Folder;
}

export interface DeleteFolderResponse {
  deleted: boolean;
}

export interface ReorderFoldersRequest {
  orderedIds: string[];
}

export interface SessionTemplateFillJobResponse {
  job: SessionTemplateFillJobDetail;
}

// Not inferred from meetingWindow.platform: a detected meeting can still be recorded as system audio.
export type SessionCaptureMode = "supported_app" | "system_audio";

export interface CreateRecallSdkUploadRequest {
  captureMode?: SessionCaptureMode | null;
  meetingWindow: {
    id: string;
    platform?: string | null;
    title?: string | null;
    url?: string | null;
  } | null;
  sessionId: string;
  // True only where filming can't trigger the macOS Screen Recording prompt.
  video?: boolean | null;
  inPerson?: boolean | null;
}

export interface CreateRecallSdkUploadResponse {
  sdkUploadId: string;
  uploadToken: string;
}

export const SEARCH_PATH = "/search";
export const CHAT_PATH = "/chat";
// Must stay under CHAT_PATH: that is how it inherits sign-in checks.
export const CHAT_SESSIONS_PATH = "/chat/sessions";
export const CHAT_TITLE_MAX_LENGTH = 100;
export const CHAT_DISPLAY_TEXT_MAX_LENGTH = 200;
// Must stay exactly "Help me": the server's help ladder finds earlier taps by this text.
export const CHAT_QUICK_HELP_DISPLAY_TEXT = "Help me";

// Must stay under CHAT_PATH: that is how it inherits sign-in checks.
export const CHAT_FILES_PATH = "/chat/files";

export type ChatFileKind = "image" | "pdf" | "docx" | "xlsx" | "pptx" | "csv" | "text";

export interface ChatFile {
  id: string;
  name: string;
  kind: ChatFileKind;
  mediaType: string;
  sizeBytes: number;
  pages: number;
}

export interface ChatFileUploadResponse {
  file: ChatFile;
}

export type ChatFileErrorCode =
  | "unsupported_format"
  | "file_too_large"
  | "file_too_long"
  | "unreadable_file"
  | "chat_files_full"
  | "chat_file_unavailable";

export const CHAT_FILE_MAX_BYTES = 10 * 1024 * 1024;
export const CHAT_FILES_PER_MESSAGE = 5;
export const CHAT_FILES_MAX_PAGES = 100;
export const CHAT_FILE_KINDS_SENT_WHOLE: readonly ChatFileKind[] = ["image", "pdf"];
export function chatFileSentWhole(kind: ChatFileKind): boolean {
  return CHAT_FILE_KINDS_SENT_WHOLE.includes(kind);
}
export const CHAT_FILES_MAX_PICTURE_PDF_BYTES = 8 * 1024 * 1024;
export const CHAT_FILE_TEXT_CHARS_PER_PAGE = 3000;
export const CHAT_FILE_IMAGE_MAX_EDGE = 2000;

export const CHAT_FILE_TYPES: Readonly<
  Record<string, { kind: ChatFileKind; mediaType: string }>
> = {
  png: { kind: "image", mediaType: "image/png" },
  jpg: { kind: "image", mediaType: "image/jpeg" },
  jpeg: { kind: "image", mediaType: "image/jpeg" },
  webp: { kind: "image", mediaType: "image/webp" },
  gif: { kind: "image", mediaType: "image/gif" },
  pdf: { kind: "pdf", mediaType: "application/pdf" },
  docx: {
    kind: "docx",
    mediaType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  },
  xlsx: {
    kind: "xlsx",
    mediaType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  },
  pptx: {
    kind: "pptx",
    mediaType: "application/vnd.openxmlformats-officedocument.presentationml.presentation"
  },
  csv: { kind: "csv", mediaType: "text/csv" },
  txt: { kind: "text", mediaType: "text/plain" },
  md: { kind: "text", mediaType: "text/markdown" }
};

export function chatFileTypeFor(
  name: string,
  mediaType?: string
): { kind: ChatFileKind; mediaType: string } | null {
  const extension = /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase();
  if (extension && CHAT_FILE_TYPES[extension]) {
    return CHAT_FILE_TYPES[extension];
  }
  const media = mediaType?.toLowerCase();
  return Object.values(CHAT_FILE_TYPES).find((type) => type.mediaType === media) ?? null;
}

export const BILLING_PATH = "/billing";
export const BILLING_PRICING_PATH = "/billing/pricing";
export const BILLING_CHECKOUT_PATH = "/billing/checkout";
export const BILLING_CHECKOUT_RESULT_PATH = "/billing/checkout-result";
export const BILLING_PORTAL_PATH = "/billing/portal";
export const BILLING_DETAILS_PATH = "/billing/details";
export const STRIPE_WEBHOOK_PATH = "/webhooks/stripe";
export const WORKOS_WEBHOOK_PATH = "/webhooks/workos";

export type SubscriptionTier = "starter" | "personal" | "business";

export type SubscriptionStatus =
  | "active"
  | "past_due"
  | "canceled"
  | "incomplete"
  | "incomplete_expired"
  | "trialing"
  | "unpaid"
  | "paused";

export type BillingInterval = "monthly" | "annual";

export interface BillingPriceInfo {
  amount: number;
  currency: string;
  interval: string;
}

export interface BillingTierPricing {
  monthly: BillingPriceInfo | null;
  annual: BillingPriceInfo | null;
}

export interface BillingOffer {
  tier: "business";
  interval: "annual";
  percentOff: number;
  endsAt: string;
}

export interface BillingPricing {
  personal: BillingTierPricing;
  business: BillingTierPricing;
  offer?: BillingOffer | null;
}

export interface BillingState {
  tier: SubscriptionTier;
  status: SubscriptionStatus | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  stripeCustomerId: string | null;
  quantity: number;
  interval?: BillingInterval;
  organizationId: string | null;
  organizationName: string | null;
  // Only the remaining count crosses the wire: limits and periods stay on the server.
  documentDownloadsRemaining: number | null;
  aiActionsRemaining: number | null;
  aiActionsResetAt: string | null;
  purchaseRefusals?: Record<"personal" | "business", CheckoutRefusalReason | null>;
  recordingMinutesRemaining?: number | null;
  recordingMinutesResetAt?: string | null;
  trialEndsAt?: string;
}

export type CheckoutRefusalReason =
  | "workspace_on_business"
  | "teammate_already_pays"
  | "personal_is_for_one_person";

export interface CheckoutRefusedResponse {
  error: CheckoutRefusalReason;
  message: string;
  workspaceName: string | null;
}

export type BillingPortalFlow = "payment_method_update" | "subscription_cancel";

export interface BillingPaymentMethod {
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
}

export type BillingInvoiceStatus =
  | "draft"
  | "open"
  | "paid"
  | "uncollectible"
  | "void";

export interface BillingInvoice {
  id: string;
  date: string;
  total: number;
  currency: string;
  status: BillingInvoiceStatus | null;
  hostedInvoiceUrl: string | null;
}

export interface BillingNextCharge {
  amount: number;
  currency: string;
  date: string;
  members: number;
  unitAmount: number;
  planAmount: number;
  interval: BillingInterval;
  memberChangesAmount: number;
  creditApplied: number;
  card: { brand: string; last4: string } | null;
}

export interface BillingLastCharge {
  amount: number;
  currency: string;
  date: string;
  card: { brand: string; last4: string } | null;
}

export interface BillingOverduePayment {
  amount: number;
  currency: string;
  date: string;
  nextAttempt: string | null;
}

export interface BillingDetails {
  paymentMethod: BillingPaymentMethod | null;
  invoices: BillingInvoice[];
  nextCharge?: BillingNextCharge;
  lastCharge?: BillingLastCharge;
  overduePayment?: BillingOverduePayment;
}

export type CheckoutResultStatus = "succeeded" | "failed" | "expired";

export interface CheckoutResult {
  status: CheckoutResultStatus;
  tier: "personal" | "business" | null;
  message: string | null;
  createdAt: string;
}

export interface GetCheckoutResultResponse {
  result: CheckoutResult | null;
}

export const WORKSPACE_INVITE_MAX = 50;

export interface CreateOrganizationRequest {
  name: string;
  invite?: string[];
}

export interface CreateOrganizationResponse {
  organizationId: string;
  organizationName: string;
  invitesFailed?: string[];
}

export interface InviteToOrganizationRequest {
  invite: string[];
}

export interface InviteToOrganizationResponse {
  invitesFailed: string[];
}

export const ORG_ADMIN_PATH = "/org/admin";
export const ORG_ACTIVITY_PATH = "/org/activity";
export const ORG_INVITATIONS_PATH = "/org/invitations";
export const ORG_MEMBERS_PATH = "/org/members";
export const MY_WORKSPACES_PATH = "/me/workspaces";
export const ORG_ACTIVITY_MAX_DAYS = 92;

export type BusinessAccess = "business" | "trial" | null;

export interface OrgAdminResponse {
  workspace: { id: string; name: string };
  access: BusinessAccess;
  trialEndsAt: string | null;
}

export interface ActivityTotals {
  calls: number;
  talkSeconds: number;
  writeUps: number;
  activeCallers: number;
}

export interface ActivityMember {
  actorId: string;
  name: string | null;
  email: string | null;
  pictureUrl: string | null;
  isAdmin: boolean;
  calls: number;
  talkSeconds: number;
  writeUps: number;
  lastCallAt: string | null;
}

export interface PendingInvitation {
  id: string;
  email: string;
  invitedAt: string;
  expiresAt: string;
}

export interface ActivityDay {
  date: string;
  calls: number;
}

export interface TemplateActivity {
  templateId: string;
  calls: number;
  writeUps?: number;
}

export interface OrgActivityResponse {
  totals: ActivityTotals;
  previousTotals: ActivityTotals;
  members: ActivityMember[];
  formerMembers: Omit<ActivityTotals, "activeCallers"> | null;
  invites: PendingInvitation[];
  daily: ActivityDay[];
  templates: TemplateActivity[];
}

export const ORG_ACTIVITY_MEMBERS_PATH = "/org/activity/members";

export interface OrgMemberActivityResponse {
  member: ActivityMember;
  previousTotals: Omit<ActivityTotals, "activeCallers">;
  daily: ActivityDay[];
  templates: TemplateActivity[];
}

export const ORG_ACTIVITY_TEMPLATES_PATH = "/org/activity/templates";

export interface TemplateMemberActivity {
  actorId: string;
  name: string | null;
  email: string | null;
  pictureUrl: string | null;
  calls: number;
  talkSeconds: number;
  writeUps: number;
}

export interface OrgTemplateActivityResponse {
  templateId: string;
  totals: Omit<ActivityTotals, "activeCallers">;
  previousTotals: Omit<ActivityTotals, "activeCallers">;
  members: TemplateMemberActivity[];
  formerMemberCalls: number;
  daily: ActivityDay[];
}

// Admins see this: never add a call's title, notes, transcript or answers.
export const ORG_ACTIVITY_CALLS_PATH = "/org/activity/calls";
export const ORG_ACTIVITY_CALLS_PAGE = 25;
export const ORG_ACTIVITY_CALLS_MAX_PAGE = 100;

export type ActivityCallOrder = "recent" | "longest";

export interface ActivityCall {
  id: string;
  actorId: string;
  startedAt: string;
  durationSeconds: number;
  templateId: string | null;
  answersCaptured: number;
  answersAsked: number;
  status: "ready" | "pending" | "failed";
}

export interface OrgCallsResponse {
  calls: ActivityCall[];
  nextCursor: string | null;
}

// Admins see this: never add a title, notes, transcript or who else is on the call.
export const ORG_ACTIVITY_LIVE_PATH = "/org/activity/live";

export interface LiveCall {
  id: string;
  actorId: string;
  startedAt: string;
  elapsedSeconds: number;
  templateId: string | null;
}

export interface OrgLiveCallsResponse {
  calls: LiveCall[];
  // False just after a server restart: a call missing from the list then may still be running.
  isSettled: boolean;
}

export interface MyWorkspace {
  id: string;
  name: string;
  isAdmin: boolean;
}

export interface MyWorkspacesResponse {
  workspaces: MyWorkspace[];
}

export type BillingReturnTo = "admin";

export interface SearchSnippetHighlight {
  start: number;
  end: number;
}

export type SearchResultType = "session" | "template";

interface SearchResultBase {
  id: string;
  title: string;
  subtitle: string | null;
  timestamp: string | null;
  snippetText: string;
  snippetHighlights: SearchSnippetHighlight[];
  relevance: number;
}

export interface SessionSearchResult extends SearchResultBase {
  type: "session";
  sharedBy?: { name: string | null };
}

export interface TemplateSearchResult extends SearchResultBase {
  type: "template";
}

export type SearchResultItem = SessionSearchResult | TemplateSearchResult;

export interface SearchResponse {
  results: SearchResultItem[];
}

export interface ChatRequest {
  message?: string;
  // Deprecated: older app builds still send this. Exactly one of message / messages carries the turn.
  messages?: Array<{ role: "user" | "assistant"; content: string }>;
  chatSessionId?: string;
  // The meeting's id: not chatSessionId, and not a cited ChatSource.sessionId.
  anchorSessionId?: string;
  anchorFolderId?: string;
  modelId?: AiModelId;
  // Stored as the user turn in place of message; the model still sees the full message this turn.
  displayText?: string;
  timeZone?: string;
  quickHelp?: boolean;
  image?: CopilotPromptImage;
  fileIds?: string[];
  peopleLookup?: boolean;
}

// A missing kind means "session": older stored rows have none.
export type ChatSource =
  | {
      kind: "session";
      sessionId: string;
      startedAt: string;
      endedAt: string;
      snippet: string;
    }
  | {
      kind: "web";
      url: string;
      title: string;
    };

export type ChatStreamEvent =
  | { type: "delta"; content: string }
  | { type: "status"; message: string }
  | ({ type: "source" } & ChatSource)
  // Sent before any content: a turn that dies mid-stream must still leave the client the id.
  | {
      type: "chat_session";
      chatSessionId: string;
      hasImage?: boolean;
    }
  | {
      type: "done";
      sources: ChatSource[];
      chatSessionId: string;
    }
  // No "done" follows: the client must finalize the message itself.
  | { type: "error"; message: string }
  | {
      type: "notes_updated";
      sessionId: string;
      doc: TiptapDoc | null;
      tidiedAt: string;
      changedBlocks: number[][];
      target?: "original" | "enhanced";
      // When present, a live notepad applies these and must not adopt doc whole.
      changes?: CopilotNotesEditChange[];
    }
  | {
      type: "qualification_updated";
      sessionId: string;
      updatedFields: QualificationFieldState[];
      changedFieldIds: string[];
      updatedAt: string;
    }
  | { type: "answer_reset" }
  | { type: "template_created"; templateId: string; name: string }
  | { type: "people"; messageId: string; answer: PeopleAnswer };

export interface ChatSessionSummary {
  id: string;
  title: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PersistedChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
  anchor?: { sessionId: string; title: string };
  files?: ChatFile[];
  people?: PeopleAnswer;
  createdAt: string;
}

export const CHAT_SESSIONS_MAX_LIMIT = 500;

export interface ChatSessionListResponse {
  chats: ChatSessionSummary[];
}

export interface ChatSessionDetailResponse {
  chat: ChatSessionSummary;
  messages: PersistedChatMessage[];
}

export interface DeleteChatSessionResponse {
  deleted: boolean;
}

export interface RenameChatSessionRequest {
  title: string;
}

export interface RenameChatSessionResponse {
  title: string;
}

export interface PeopleProfile {
  name: string;
  title: string | null;
  company: string | null;
  location: string | null;
  linkedinUrl: string;
  photoUrl: string | null;
  why: string | null;
}

export type PeopleResult = "match" | "choose" | "needs_name" | "not_found";

export type PeopleCardView = "suggest" | "others" | "name_box";

export interface PeopleAnswerPerson {
  id: string;
  label: string;
  role: string | null;
  result: PeopleResult;
  profiles: PeopleProfile[];
  others: PeopleProfile[];
  heard: string | null;
  view: PeopleCardView;
  typedName: string | null;
  saved: { savedPersonId: string; linkedinUrl: string } | null;
}

export interface PeopleAnswer {
  sessionId: string;
  people: PeopleAnswerPerson[];
}

export type SavedPersonSource = "confirmed" | "email";

export interface SavedPerson {
  id: string;
  name: string;
  title: string | null;
  company: string | null;
  location: string | null;
  linkedinUrl: string;
  photoUrl: string | null;
  callLabel: string | null;
  source: SavedPersonSource;
  email: string | null;
  createdAt: string;
}

export interface SavePersonRequest {
  messageId: string;
  personId: string;
  linkedinUrl: string;
}

export interface SavePersonResponse {
  person: SavedPerson;
  card: PeopleAnswerPerson;
}

export interface RemoveSavedPersonResponse {
  removed: boolean;
  card: PeopleAnswerPerson | null;
}

export interface SetPeopleCardViewRequest {
  messageId: string;
  personId: string;
  view: PeopleCardView;
}

export interface FindPersonRequest {
  messageId: string;
  personId: string;
  name: string;
}

export interface PeopleCardResponse {
  card: PeopleAnswerPerson;
}

export const PEOPLE_FIND_NAME_MAX_LENGTH = 120;

export const PEOPLE_PATH = "/people";

export interface PersonMeeting
  extends Pick<
    SessionSummary,
    | "id"
    | "startedAt"
    | "endedAt"
    | "meetingTitle"
    | "userMeetingTitle"
    | "counterpartName"
    | "calendarEvent"
    | "participants"
    | "folderIds"
  > {
  sharedBy: { name: string | null } | null;
}

export interface PeopleListEntry {
  key: string;
  name: string;
  title: string | null;
  company: string | null;
  location: string | null;
  linkedinUrl: string;
  photoUrl: string | null;
  email: string | null;
  meetings: PersonMeeting[];
}

export interface PeopleListResponse {
  people: PeopleListEntry[];
}

// Required by Microsoft Store policy 11.16: users must be able to report AI content.
export const ISSUE_REPORTS_PATH = "/issue-reports";
export const ISSUE_REPORT_DETAILS_MAX_LENGTH = 4000;
export const ISSUE_REPORT_MESSAGE_MAX_LENGTH = 20_000;

export const CHAT_MESSAGE_ISSUE_REASONS = [
  "not_accurate",
  "wrong_meeting_context",
  "incomplete",
  "inappropriate",
  "other"
] as const;
export type ChatMessageIssueReason = (typeof CHAT_MESSAGE_ISSUE_REASONS)[number];
export function isChatMessageIssueReason(
  value: unknown
): value is ChatMessageIssueReason {
  return (CHAT_MESSAGE_ISSUE_REASONS as readonly unknown[]).includes(value);
}

export const GENERAL_ISSUE_REASONS = [
  "bug",
  "recording_transcript",
  "inappropriate_ai_content",
  "billing_account",
  "other"
] as const;
export type GeneralIssueReason = (typeof GENERAL_ISSUE_REASONS)[number];
export function isGeneralIssueReason(value: unknown): value is GeneralIssueReason {
  return (GENERAL_ISSUE_REASONS as readonly unknown[]).includes(value);
}

export interface IssueReportClient {
  appVersion: string;
  platform: string;
}

export type IssueReportKind = IssueReportRequest["kind"];

export type IssueReportRequest =
  | {
      kind: "chat_message";
      chatSessionId?: string;
      messageContent: string;
      reason?: ChatMessageIssueReason;
      details?: string;
      client?: IssueReportClient;
    }
  | {
      kind: "general";
      reason?: GeneralIssueReason;
      details: string;
      client?: IssueReportClient;
    };

export interface IssueReportResponse {
  ok: true;
}
