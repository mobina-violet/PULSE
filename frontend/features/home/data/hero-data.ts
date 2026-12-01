
export type HeroSlide = {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  label: string;
};

export const heroSlides: readonly HeroSlide[] = [
  {
    id: "concert",
    title: "نبض شب",
    description: "تجربه‌ای فراتر از موسیقی",
    category: "کنسرت",
    image: "/images/hero/concert.webp",
    label: "LIVE MUSIC",
  },
  {
    id: "cinema",
    title: "فراتر از تصویر",
    description: "هر فیلم، آغاز یک جهان تازه",
    category: "سینما",
    image: "/images/hero/cinema.webp",
    label: "CINEMATIC EXPERIENCE",
  },
  {
    id: "theater",
    title: "آخرین پرده",
    description: "جایی که داستان‌ها جان می‌گیرند",
    category: "تئاتر",
    image: "/images/hero/theater.webp",
    label: "LIVE PERFORMANCE",
  },
];
