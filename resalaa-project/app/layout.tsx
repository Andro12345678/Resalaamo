import type { Metadata } from "next";
import { Alexandria, Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap"
});

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  variable: "--font-alexandria",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://resalaa-courses.local"),
  title: "دروس تقوية رسالة",
  description: "انضم لتجربة تطوعية تعليمية تصنع أثرًا حقيقيًا.",
  openGraph: {
    title: "دروس تقوية رسالة",
    description: "مش مجرد تطوع... دي تجربة هتغيّرك فعلًا.",
    images: ["/assets/resalaa-logo-source.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${alexandria.variable}`}>
      <body>{children}</body>
    </html>
  );
}
