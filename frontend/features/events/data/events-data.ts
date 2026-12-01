
export type Event = {
  id: number;
  slug: string;
  title: string;
  category: string;
  city: string;
  date: string;
  price: number;
  image: string;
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
  },
];
