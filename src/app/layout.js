import { localFont } from "next/font/local";

import "./globals.css";

export const metadata = {
  title: "ParsiSports",
  description: "یک وبلاگ برای گفت و گو های ورزشی",
};

const iranSans = localFont({
  src: "./../../public/fonts/IRANSans.ttf",
});

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <div
          className={`min-h-screen bg-[#0a0a0a] text-white ${iranSans.className}`}
        >
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
