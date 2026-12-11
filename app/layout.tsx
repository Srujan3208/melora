import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MELORA — Make room for what matters",
    template: "%s | MELORA",
  },
  description:
    "A thoughtful personal companion for capturing tasks, notes and goals. Keep everyday life a little clearer with MELORA.",
  applicationName: "MELORA",
  keywords: ["personal productivity", "tasks", "notes", "goals", "personal companion"],
  openGraph: {
    type: "website",
    siteName: "MELORA",
    title: "MELORA — Make room for what matters",
    description: "A thoughtful personal space for the things you want to remember.",
  },
  twitter: {
    card: "summary",
    title: "MELORA — Make room for what matters",
    description: "A thoughtful personal space for the things you want to remember.",
  },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export const viewport: Viewport = {
  themeColor: "#050606",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
