
type NavigationItem = {
  label: string;
  href: string;
};

export const navigationItems = [
  {
    label: "خانه",
    href: "/",
  },
  {
    label: "کشف رویدادها",
    href: "/events",
  },
  {
    label: "کنسرت",
    href: "/events?category=concert",
  },
  {
    label: "سینما",
    href: "/events?category=cinema",
  },
  {
    label: "تئاتر",
    href: "/events?category=theater",
  },
  {
    label: "جشنواره‌ها",
    href: "/events?category=festival",
  },
  {
    label: "تقویم رویدادها",
    href: "/calendar",
  },
  {
    label: "درباره ما",
    href: "/about",
  },
] as const satisfies readonly NavigationItem[];
