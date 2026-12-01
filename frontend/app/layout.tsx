import type { Metadata } from "next";

import "@fontsource-variable/vazirmatn";
import "@fontsource-variable/space-grotesk";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PULSE | تجربه‌اش کن",
    template: "%s | PULSE",
  },
  description:
    "پالس، پلتفرم کشف و رزرو رویدادهای فرهنگی و هنری؛ کنسرت، سینما، تئاتر و جشنواره.",
  applicationName: "PULSE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="antialiased">{children}</body>
    </html>
  );
}
