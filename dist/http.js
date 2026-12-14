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
export const NOTE_EVIDENCE_ATTR = "evidence";
export const USER_MEETING_TITLE_MAX_LENGTH = 200;
export const SPEAKER_NAME_MAX_LENGTH = 100;
export const USER_NOTES_MAX_BYTES = 256 * 1024;
export const QUALIFICATION_FIELD_VALUE_MAX_LENGTH = 4000;
export const WORKSPACE_MEMBERS_PATH = "/workspace/members";
export const SHARED_WITH_ME_PATH = "/shared-with-me";
export const MEETING_SHARE_NOTE_MAX_LENGTH = 500;
export const MEETING_SHARE_MAX_RECIPIENTS = 50;
export const MEETING_SHARE_EMAILS_PER_DAY = 20;
export const MEETING_SHARE_WAIT_DAYS = 90;
export const NOTIFICATIONS_PATH = "/notifications";
export const NOTIFICATIONS_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;
export const FOLDERS_PATH = "/folders";
export const FOLDER_NAME_MAX_LENGTH = 100;
// Holds a Lucide key or a legacy emoji; the cap must fit multi-codepoint emoji sequences.
export const FOLDER_ICON_MAX_LENGTH = 24;
export const FOLDER_COLOR_MAX_LENGTH = 9;
export const FOLDER_ICON_IMAGE_MAX_LENGTH = 200_000;
export const SESSIONS_FOLDER_QUERY_PARAM = "folderId";
export const FOLDER_PEOPLE_MAX = 200;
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
export const CHAT_FILE_MAX_BYTES = 10 * 1024 * 1024;
export const CHAT_FILES_PER_MESSAGE = 5;
export const CHAT_FILES_MAX_PAGES = 100;
export const CHAT_FILE_KINDS_SENT_WHOLE = ["image", "pdf"];
export function chatFileSentWhole(kind) {
    return CHAT_FILE_KINDS_SENT_WHOLE.includes(kind);
}
export const CHAT_FILES_MAX_PICTURE_PDF_BYTES = 8 * 1024 * 1024;
export const CHAT_FILE_TEXT_CHARS_PER_PAGE = 3000;
export const CHAT_FILE_IMAGE_MAX_EDGE = 2000;
export const CHAT_FILE_TYPES = {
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
export function chatFileTypeFor(name, mediaType) {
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
export const WORKSPACE_INVITE_MAX = 50;
export const ORG_ADMIN_PATH = "/org/admin";
export const ORG_ACTIVITY_PATH = "/org/activity";
export const ORG_INVITATIONS_PATH = "/org/invitations";
export const ORG_MEMBERS_PATH = "/org/members";
export const MY_WORKSPACES_PATH = "/me/workspaces";
export const ORG_ACTIVITY_MAX_DAYS = 92;
export const ORG_ACTIVITY_MEMBERS_PATH = "/org/activity/members";
export const ORG_ACTIVITY_TEMPLATES_PATH = "/org/activity/templates";
// Admins see this: never add a call's title, notes, transcript or answers.
export const ORG_ACTIVITY_CALLS_PATH = "/org/activity/calls";
export const ORG_ACTIVITY_CALLS_PAGE = 25;
export const ORG_ACTIVITY_CALLS_MAX_PAGE = 100;
// Admins see this: never add a title, notes, transcript or who else is on the call.
export const ORG_ACTIVITY_LIVE_PATH = "/org/activity/live";
export const CHAT_SESSIONS_MAX_LIMIT = 500;
export const PEOPLE_FIND_NAME_MAX_LENGTH = 120;
export const PEOPLE_PATH = "/people";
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
];
export function isChatMessageIssueReason(value) {
    return CHAT_MESSAGE_ISSUE_REASONS.includes(value);
}
export const GENERAL_ISSUE_REASONS = [
    "bug",
    "recording_transcript",
    "inappropriate_ai_content",
    "billing_account",
    "other"
];
export function isGeneralIssueReason(value) {
    return GENERAL_ISSUE_REASONS.includes(value);
}
