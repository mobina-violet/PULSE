
export type EventSession = {
  id: string;
  date: string;
  time: string;
  available: boolean;
};

export type Event = {
  id: number;
  slug: string;
  title: string;
  category: string;
  city: string;
  date: string;
  price: number;
  image: string;

  description: string;
  venue: string;
  duration: number;
  sessions: readonly EventSession[];
};

export const events: readonly Event[] = [
  {
    id: 1,
    slug: "night-pulse",
    title: "نبض شب",
    category: "concert",
    city: "tehran",
    date: "2026-12-10",
    price: 450000,
    image: "/images/hero/concert.webp",

    description:
      "نبض شب، تجربه‌ای متفاوت از موسیقی زنده است؛ ترکیبی از صدا، نور و احساس که لحظه‌هایی فراموش‌نشدنی را برای علاقه‌مندان موسیقی رقم می‌زند.",

    venue: "سالن نمونه تهران",
    duration: 90,

    sessions: [
      {
        id: "concert-101",
        date: "2026-12-10",
        time: "18:00",
        available: true,
      },
      {
        id: "concert-102",
        date: "2026-12-10",
        time: "21:00",
        available: true,
      },
      {
        id: "concert-103",
        date: "2026-12-10",
        time: "23:00",
        available: false,
      },
    ],
  },

  {
    id: 2,
    slug: "beyond-the-image",
    title: "فراتر از تصویر",
    category: "cinema",
    city: "tehran",
    date: "2026-12-12",
    price: 120000,
    image: "/images/hero/cinema.webp",

    description:
      "سفری به دنیای سینما و داستان‌هایی که مرز میان خیال و واقعیت را از بین می‌برند. فرصتی برای تجربه متفاوت هنر تصویر.",

    venue: "پردیس سینمایی نمونه",
    duration: 110,

    sessions: [
      {
        id: "cinema-201",
        date: "2026-12-12",
        time: "16:00",
        available: true,
      },
      {
        id: "cinema-202",
        date: "2026-12-12",
        time: "19:00",
        available: true,
      },
    ],
  },

  {
    id: 3,
    slug: "the-last-act",
    title: "آخرین پرده",
    category: "theater",
    city: "shiraz",
    date: "2026-12-15",
    price: 250000,
    image: "/images/hero/theater.webp",

    description:
      "روایتی زنده از احساسات، انتخاب‌ها و داستان‌هایی که روی صحنه جان می‌گیرند. تجربه‌ای برای علاقه‌مندان هنر نمایش.",

    venue: "تالار نمایش نمونه شیراز",
    duration: 75,

    sessions: [
      {
        id: "theater-301",
        date: "2026-12-15",
        time: "17:00",
        available: true,
      },
      {
        id: "theater-302",
        date: "2026-12-15",
        time: "20:00",
        available: false,
      },
    ],
  },
];
