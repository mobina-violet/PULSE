import type { Metadata } from "next";

import "@fontsource-variable/vazirmatn";
import "@fontsource-variable/syne";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "پالس | کشف و رزرو رویدادها",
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
      <body className="antialiased">
        <a
          href="#main-content"
          className="
            sr-only
            focus:not-sr-only
            focus:fixed
            focus:start-4
            focus:top-4
            focus:z-[100]
            focus:rounded-lg
            focus:bg-primary
            focus:px-4
            focus:py-3
            focus:text-primary-foreground
          ">
          رفتن به محتوای اصلی
        </a>

        <Header />

        {children}
        <Footer />
      </body>
    </html>
  );
}
