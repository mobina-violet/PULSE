
import { events } from "@/features/events/data/events-data";

export type SeatTier = "vip" | "premium" | "standard";

export type Seat = {
  id: string;
  row: string;
  number: number;
  tier: SeatTier;
  price: number;
  status: "available" | "reserved";
};

export const MAX_SEATS = 6;

export const seatRows = [
  "A", "B", "C", "D",
  "E", "F", "G", "H",
] as const;

export const seatTierLabels: Record<SeatTier, string> = {
  vip: "VIP",
  premium: "Premium",
  standard: "Standard",
};

export function generateSeats(
  basePrice: number,
  sessionId: string,
): Seat[] {
  const seats: Seat[] = [];

  const seed = Array.from(sessionId).reduce(
    (total, character) =>
      total + character.charCodeAt(0),
    0,
  );

  seatRows.forEach((row, rowIndex) => {
    const tier: SeatTier =
      rowIndex < 2
        ? "vip"
        : rowIndex < 4
          ? "premium"
          : "standard";

    const multiplier =
      tier === "vip"
        ? 1.6
        : tier === "premium"
          ? 1.3
          : 1;

    for (let number = 1; number <= 8; number++) {
      const isReserved =
        (rowIndex * 8 + number + seed) % 7 === 0;

      seats.push({
        id: `${row}${number}`,
        row,
        number,
        tier,
        price: Math.round(basePrice * multiplier),
        status: isReserved ? "reserved" : "available",
      });
    }
  });

  return seats;
}

export function getBookingContext(sessionId: string) {
  const event = events.find((item) =>
    item.sessions.some(
      (session) => session.id === sessionId,
    ),
  );

  if (!event) return null;

  const session = event.sessions.find(
    (item) => item.id === sessionId,
  );

  if (!session) return null;

  return {
    event,
    session,
    seats: generateSeats(event.price, sessionId),
  };
}
