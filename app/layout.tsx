import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MELORA — Make room for what matters",
    template: "%s | MELORA",
  },
  description:
    "MELORA is your thoughtful AI life companion for organising tasks, reminders, calendar events, notes, goals and everyday routines.",
  applicationName: "MELORA",
  keywords: ["MELORA", "AI life companion", "personal assistant", "tasks", "reminders", "calendar", "notes", "goals", "habits", "automation"],
  openGraph: {
    type: "website",
    siteName: "MELORA",
    title: "MELORA — Your AI Life Companion",
    description: "Your thoughtful space for tasks, reminders, calendar, notes, goals and everyday life.",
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
  themeColor: "#F5F3EF",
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
