import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata = {
  title: "آکادمی زبان دژاوو",
  description: "آموزش تخصصی زبان انگلیسی",
  icons: {
    icon: "/icon.png", 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.className}>
      <body className="bg-slate-50 text-slate-900 antialiased selection:bg-brand-orange selection:text-white">
        {children}
      </body>
    </html>
  );
}