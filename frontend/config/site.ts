
export const siteConfig = {
  name: "PULSE",

  title: "پالس | کشف و رزرو رویدادها",

  description:
    "پالس، پلتفرم کشف و رزرو رویدادهای فرهنگی و هنری شامل کنسرت، سینما و تئاتر؛ پروژه نمایشی رزرو آنلاین.",

  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
  ).replace(/\/+$/, ""),

  locale: "fa_IR",

  allowIndexing:
    process.env.PULSE_ALLOW_INDEXING === "true",
};
