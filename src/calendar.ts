export type CalendarProvider = "google" | "microsoft";

export type CalendarConnectionStatus =
  | "disconnected"
  | "connected"
  | "reconnect_required";

export interface CalendarProviderAuthConfig {
  provider: CalendarProvider;
  configured: boolean;
  authorizeUrl: string | null;
  clientId: string | null;
  redirectUri: string | null;
  scopes: string[];
}

export interface CalendarConnectionSummary {
  provider: CalendarProvider;
  connectionStatus: CalendarConnectionStatus;
  providerAccountId: string | null;
  providerDisplayName: string | null;
  providerEmail: string | null;
  grantedScopes: string[];
  selectedCalendarIds: string[];
  lastAuthErrorMessage: string | null;
  updatedAt: string | null;
}

export interface CalendarAttendeePreview {
  displayName: string | null;
  email: string | null;
}

export type CalendarEventSource = "google" | "microsoft" | "manual";

// The app's avatarColor.ts hashes into this list: reordering it recolours every avatar.
export const MANUAL_EVENT_COLORS = [
  "#d06b5a",
  "#c97b54",
  "#e0b24a",
  "#9aa84e",
  "#6fae6f",
  "#4a9d8e",
  "#5a8bc2",
  "#8b7fd6",
  "#b56fbf",
  "#d67b9c",
] as const;

export interface CalendarEvent {
  id: string;
  source: CalendarEventSource;
  title: string | null;
  startsAt: string;
  endsAt: string;
  timeZone: string | null;
  attendees: CalendarAttendeePreview[];
  color?: string | null;
}

export interface CalendarConnectionsResponse {
  connections: CalendarConnectionSummary[];
  authProviders: CalendarProviderAuthConfig[];
}

export interface CompleteCalendarConnectionRequest {
  code: string;
  codeVerifier: string;
  redirectUri: string;
}

export interface CompleteCalendarConnectionResponse {
  connection: CalendarConnectionSummary;
}

export interface DeleteCalendarConnectionResponse {
  provider: CalendarProvider;
  disconnected: boolean;
}

export interface CalendarEventsResponse {
  events: CalendarEvent[];
  failedProviders?: CalendarProvider[];
}

export const MANUAL_EVENT_TITLE_MAX_LENGTH = 200;

export interface CreateManualEventRequest {
  title: string;
  startsAt: string;
  endsAt: string;
  timeZone?: string | null;
  color?: string | null;
}

export interface CreateManualEventResponse {
  event: CalendarEvent;
}

export interface UpdateManualEventRequest {
  title: string;
  startsAt: string;
  endsAt: string;
  timeZone?: string | null;
  color?: string | null;
}

export interface UpdateManualEventResponse {
  event: CalendarEvent;
}

export interface DeleteManualEventResponse {
  deleted: boolean;
}
