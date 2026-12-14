import type { Metadata } from "next";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${PROFILE.shortName} — Software & Full-Stack Developer`,
  description:
    "Narrative engineering portfolio of Swapnil Omprakash Doddi — Computer Engineering undergraduate (Class of 2027) building Java, Python, React, Flutter, and PostgreSQL systems.",
  keywords: [
    "Swapnil Doddi",
    "Software Developer",
    "Full Stack Developer",
    "Java Developer",
    "Python Developer",
    "FastAPI",
    "Spring Boot",
    "React",
    "PostgreSQL",
    "Pune",
  ],
  openGraph: {
    title: `${PROFILE.shortName} — Software & Full-Stack Developer`,
    description:
      "Field Notes of a Builder: CodePilot, Society GatePass, jobPilot, ChatterBox, and peer-reviewed IJARSCT research.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-mode="story" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body className="font-sans antialiased selection:bg-accent selection:text-ink">
        {children}
      </body>
    </html>
  );
}
