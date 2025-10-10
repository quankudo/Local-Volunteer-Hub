// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Local Volunteer Hub",
    template: "%s | Local Volunteer Hub",
  },
  description: "Kết nối tình nguyện viên địa phương.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Local Volunteer Hub",
    description: "Cùng nhau lan tỏa giá trị cộng đồng.",
    url: "https://localvolunteerhub.com",
    siteName: "Local Volunteer Hub",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Local Volunteer Hub",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
