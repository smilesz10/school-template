import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import type { CSSProperties } from "react";
import { schoolConfig } from "@/config/school.config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const defaultDescription = `${schoolConfig.name} is a ${schoolConfig.type} in ${schoolConfig.location}. Motto: "${schoolConfig.motto}". Explore academics, faith and values, admissions, and campus life.`;

export const metadata: Metadata = {
  title: {
    default: `${schoolConfig.name} | ${schoolConfig.motto}`,
    template: `%s | ${schoolConfig.shortName}`,
  },
  description: schoolConfig.seo?.description ?? defaultDescription,
  keywords: schoolConfig.seo?.keywords ?? [
    schoolConfig.name,
    schoolConfig.shortName,
    schoolConfig.type,
    schoolConfig.location,
  ],
  openGraph: {
    title: `${schoolConfig.name} | ${schoolConfig.motto}`,
    description: schoolConfig.seo?.description ?? defaultDescription,
    type: "website",
    locale: "en_UG",
    siteName: schoolConfig.name,
    images: [
      {
        url: schoolConfig.heroImage,
        alt: schoolConfig.heroImageAlt,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeStyles = {
    "--school-primary": schoolConfig.colors.primary,
    "--school-accent": schoolConfig.colors.accent,
    "--school-background": schoolConfig.colors.background,
    "--school-surface": schoolConfig.colors.surface ?? "#FAF8F6",
    "--school-text": schoolConfig.colors.text ?? "#1F1A1A",
    "--school-muted": schoolConfig.colors.muted ?? "#5C5252",
  } as CSSProperties;

  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`} style={themeStyles}>
      <body className="min-h-screen bg-background font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
