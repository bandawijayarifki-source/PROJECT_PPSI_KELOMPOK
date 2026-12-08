import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "LAPORPARKIR BL — Layanan Pengaduan Parkir & Perhubungan Dishub Bandar Lampung",
  description:
    "Portal resmi pengaduan perparkiran, rambu, marka, APILL, dan layanan lalu lintas Dinas Perhubungan Kota Bandar Lampung.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="min-h-screen flex flex-col bg-[#F4F6F8] text-[#263445]">
        {children}
      </body>
    </html>
  );
}

