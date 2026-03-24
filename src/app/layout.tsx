import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/lib/ThemeContext";

export const metadata: Metadata = {
  title: "PoyBoi | Parv Sharma — AI/ML Engineer & Developer",
  description:
    "Portfolio of Parv Sharma (PoyBoi) — AI/ML Engineer, Computer Vision Specialist, and Full-Stack Developer. Building intelligent systems that push boundaries.",
  keywords: [
    "PoyBoi",
    "Parv Sharma",
    "AI Engineer",
    "ML Engineer",
    "Portfolio",
    "Computer Vision",
    "NLP",
    "Full-Stack Developer",
  ],
  authors: [{ name: "Parv Sharma", url: "https://github.com/PoyBoi" }],
  openGraph: {
    title: "PoyBoi | Parv Sharma — AI/ML Engineer",
    description: "Building intelligent systems that push boundaries.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
