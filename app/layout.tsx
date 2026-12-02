import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mutual Fund FAQ Assistant",
  description:
    "A facts-only mutual fund FAQ assistant for SBI Mutual Fund schemes and Kuvera statements. Every answer is short, source-linked, and free of investment advice.",
  applicationName: "Mutual Fund FAQ Assistant",
  keywords: [
    "mutual fund FAQ",
    "SBI Mutual Fund",
    "SBI Bluechip Fund",
    "ELSS lock-in",
    "Kuvera capital gains statement",
    "AMFI",
    "facts-only",
  ],
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Mutual Fund FAQ Assistant",
    description:
      "Facts-only answers about SBI Mutual Fund schemes and Kuvera statements, with public source links. No investment advice.",
    type: "website",
    locale: "en_IN",
    siteName: "Mutual Fund FAQ Assistant",
  },
  twitter: {
    card: "summary",
    title: "Mutual Fund FAQ Assistant",
    description:
      "Facts-only answers about SBI Mutual Fund schemes and Kuvera statements. No investment advice.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f7f1",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
