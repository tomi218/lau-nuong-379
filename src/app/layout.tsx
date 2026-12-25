import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lẩu Nướng 379 — Chuyên Lẩu, Nướng Bơ & Than Hoa, Đặt Cỗ Bàn",
  description:
    "Nhà hàng Lẩu Nướng 379 tại Thôn Đông Kinh, Xã Bắc Đông Hưng, Hưng Yên. Chuyên lẩu hải sản, nướng bơ, nướng than hoa, nhận đặt cỗ bàn. Hotline: 0389 247 121.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${geistSans.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen bg-stone-950 text-stone-100">{children}</body>
    </html>
  );
}
