
import type {
  Event,
  EventSession,
} from "@/features/events/data/events-data";


// Backend URL
const API_URL = process.env.PULSE_API_URL;


// API Error Handling
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}


// Base API Request
async function apiRequest<T>(
  path: string,
): Promise<T> {

  if (!API_URL) {
    throw new Error(
      "PULSE_API_URL is not configured",
    );
  }

  const response = await fetch(
    `${API_URL.replace(/\/+$/, "")}${path}`,
    {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    },
  );

  if (!response.ok) {
    throw new ApiError(
      response.status,
      `API request failed: ${response.status}`,
    );
  }

  return (await response.json()) as T;
}


// Event Filters Type
export type EventFilters = {
  q?: string;
  category?: string;
  city?: string;
  date?: string;
};


// Session Details Type
export type SessionDetails = {
  event: Event;
  session: EventSession;
};


// Seat Type
export type ApiSeat = {
  id: string;
  row: string;
  number: number;

  tier: "vip" | "premium" | "standard";

  price: number;

  status: "available" | "reserved";
};


// Health Check
export function getHealth() {
  return apiRequest<{
    status: string;
  }>("/health");
}


// Get All Events
export function getEvents(
  filters: EventFilters = {},
): Promise<Event[]> {

  const params = new URLSearchParams();

  if (filters.q) {
    params.set("q", filters.q);
  }

  if (filters.category) {
    params.set("category", filters.category);
  }

  if (filters.city) {
    params.set("city", filters.city);
  }

  if (filters.date) {
    params.set("date", filters.date);
  }

  const query = params.toString();

  return apiRequest<Event[]>(
    `/api/v1/events${query ? `?${query}` : ""}`,
  );
}


// Get Event Details
export function getEvent(
  slug: string,
): Promise<Event> {

  return apiRequest<Event>(
    `/api/v1/events/${encodeURIComponent(slug)}`,
  );
}


// Get Session Details
export function getSession(
  sessionId: string,
): Promise<SessionDetails> {

  return apiRequest<SessionDetails>(
    `/api/v1/sessions/${encodeURIComponent(sessionId)}`,
  );
}


// Get Session Seats
export function getSeats(
  sessionId: string,
): Promise<ApiSeat[]> {

  return apiRequest<ApiSeat[]>(
    `/api/v1/sessions/${encodeURIComponent(sessionId)}/seats`,
  );
}
