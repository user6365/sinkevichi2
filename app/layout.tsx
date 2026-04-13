import type { Metadata } from "next";
import { Cormorant_Garamond, Merriweather } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin", "cyrillic"],
  display: "swap",
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Свято-Покровская церковь в Мокрово",
  description: "Современный православный храм в деревне Мокрово Лунинецкого района, Лунинецкое благочиние Пинской епархии",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${cormorant.variable} ${merriweather.variable} antialiased`}
    >
      <body className="min-h-screen font-merriweather bg-[#faf8f4] text-[#2c2620]">{children}</body>
    </html>
  );
}
