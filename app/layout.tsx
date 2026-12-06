import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MD. Abdulla Al Mamon | Software Engineer",

  description:
    "MD. Abdulla Al Mamon — Software Engineer and Full-Stack Developer. Building digital experiences and engineering real-world solutions.",

  applicationName: "Mamon Portfolio",

  authors: [
    {
      name: "MD. Abdulla Al Mamon",
    },
  ],

  creator: "MD. Abdulla Al Mamon",

  keywords: [
    "MD Abdulla Al Mamon",
    "Software Engineer",
    "Full-Stack Developer",
    "Web Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Personal Portfolio",
  ],

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}