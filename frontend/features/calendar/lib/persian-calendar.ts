
export type PersianMonth = {
  year: number;
  month: number;
};

export type CalendarDay = {
  day: number;
  date: string;
  weekday: number;
};

export const MIN_YEAR = 1300;
export const MAX_YEAR = 1500;

const DAY_MS = 24 * 60 * 60 * 1000;

export const persianMonths = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
] as const;

const utcFormatter = new Intl.DateTimeFormat(
  "en-US-u-ca-persian-nu-latn",
  {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    timeZone: "UTC",
  },
);

const tehranFormatter = new Intl.DateTimeFormat(
  "en-US-u-ca-persian-nu-latn",
  {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    timeZone: "Asia/Tehran",
  },
);

function getPersianParts(
  date: Date,
  formatter: Intl.DateTimeFormat,
) {
  const parts = formatter.formatToParts(date);

  return {
    year: Number(
      parts.find((part) => part.type === "year")?.value,
    ),
    month: Number(
      parts.find((part) => part.type === "month")?.value,
    ),
    day: Number(
      parts.find((part) => part.type === "day")?.value,
    ),
  };
}

export function getToday() {
  return getPersianParts(
    new Date(),
    tehranFormatter,
  );
}

export function formatMonthKey(
  value: PersianMonth,
) {
  return `${value.year}-${String(value.month).padStart(2, "0")}`;
}

export function parseMonth(
  value: unknown,
): PersianMonth {
  const today = getToday();

  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}$/.test(value)
  ) {
    return {
      year: today.year,
      month: today.month,
    };
  }

  const [year, month] = value.split("-").map(Number);

  if (
    year < MIN_YEAR ||
    year > MAX_YEAR ||
    month < 1 ||
    month > 12
  ) {
    return {
      year: today.year,
      month: today.month,
    };
  }

  return { year, month };
}

export function shiftMonth(
  value: PersianMonth,
  amount: -1 | 1,
): PersianMonth | null {
  let year = value.year;
  let month = value.month + amount;

  if (month > 12) {
    month = 1;
    year++;
  }

  if (month < 1) {
    month = 12;
    year--;
  }

  if (year < MIN_YEAR || year > MAX_YEAR) {
    return null;
  }

  return { year, month };
}

export function getMonthDays(
  value: PersianMonth,
): CalendarDay[] {
  const days: CalendarDay[] = [];

  const start = Date.UTC(
    value.year + 621,
    2,
    18,
  );

  const end = Date.UTC(
    value.year + 622,
    2,
    24,
  );

  for (
    let timestamp = start;
    timestamp <= end;
    timestamp += DAY_MS
  ) {
    const date = new Date(timestamp);

    const parts = getPersianParts(
      date,
      utcFormatter,
    );

    if (
      parts.year !== value.year ||
      parts.month !== value.month
    ) {
      continue;
    }

    days.push({
      day: parts.day,
      date: date.toISOString().slice(0, 10),
      weekday: (date.getUTCDay() + 1) % 7,
    });
  }

  return days;
}
