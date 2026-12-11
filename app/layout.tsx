import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "MELORA — Your day, thoughtfully handled",
  description:
    "A thoughtful personal AI companion to help you remember, organize, and follow through.",
  applicationName: "MELORA",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#050606",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}