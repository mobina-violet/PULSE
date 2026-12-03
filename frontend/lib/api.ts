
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


// Request Options
type ApiRequestOptions = {
  method?: "GET" | "POST";
  body?: unknown;
  token?: string;
};


// Base API Request
export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {

  if (!API_URL) {
    throw new Error(
      "PULSE_API_URL is not configured",
    );
  }

  const response = await fetch(
    `${API_URL.replace(/\/+$/, "")}${path}`,
    {
      method: options.method ?? "GET",

      cache: "no-store",

      headers: {
        Accept: "application/json",

        ...(options.token
          ? {
              Authorization: `Bearer ${options.token}`,
            }
          : {}),

        ...(options.body !== undefined
          ? {
              "Content-Type": "application/json",
            }
          : {}),
      },

      body:
        options.body !== undefined
          ? JSON.stringify(options.body)
          : undefined,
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


// Event Filters
export type EventFilters = {
  q?: string;
  category?: string;
  city?: string;
  date?: string;
};


// Session Details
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


// Booking Quote Request
export type BookingQuoteRequest = {
  sessionId: string;
  seats: string[];
};


// Booking Quote Response
export type BookingQuoteResponse = {
  sessionId: string;
  seats: ApiSeat[];
  totalPrice: number;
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


// Get Booking Quote
export function getBookingQuote(
  payload: BookingQuoteRequest,
): Promise<BookingQuoteResponse> {

  return apiRequest<BookingQuoteResponse>(
    "/api/v1/bookings/quote",
    {
      method: "POST",
      body: payload,
    },
  );
}
