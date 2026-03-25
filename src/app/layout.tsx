import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Demo RAJDHANI SCHOOL | Elevating Minds, Inspiring Futures",
  description: "Demo RAJDHANI SCHOOL - A premier educational institution committed to excellence. Join over 1,500 students in our innovative learning community with 98% graduation rate.",
  keywords: ["Demo RAJDHANI SCHOOL", "School", "Education", "Learning", "Students", "Excellence", "Innovation"],
  authors: [{ name: "Demo RAJDHANI SCHOOL" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Demo RAJDHANI SCHOOL | Elevating Minds, Inspiring Futures",
    description: "A premier educational institution committed to excellence in education.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Demo RAJDHANI SCHOOL",
    description: "Elevating Minds, Inspiring Futures",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
        suppressHydrationWarning
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
