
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
    label: "رویدادها",
    href: "/#events",
  },
  {
    label: "دسته‌بندی‌ها",
    href: "/#categories",
  },
  {
    label: "درباره ما",
    href: "/#about",
  },
] as const satisfies readonly NavigationItem[];
