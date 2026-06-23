import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { I18nProviderClient } from "@/locales/client";
import { ReactNode } from "react";
import LocaleLayoutContent from "./localeLayoutContent";
import { GoogleAnalytics } from "@next/third-parties/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://geoweba.transformatek.dz"),
  title: "Geoweba | GIS | Webmapping | Business",
  description: "Where Geospatial Analysis meet Business Needs",
  keywords: "geospatial, gis, intelligence, business, spatial data science, algeria, cartography",
  openGraph: {
    type: "website",
    title: "Geoweba | GIS | Webmapping | Business",
    siteName: "Geoweba",
    url: "https://geoweba.transformatek.dz/",
    images: [
      {
        url: "/images/geoweba_green.png",
        width: 1200,
        height: 630,
        alt: "Geoweba Logo",
      },
    ],
    description: "Where Geospatial Analysis meet Business Needs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Geoweba | GIS | Webmapping | Business",
    description: "Where Geospatial Analysis meet Business Needs",
    images: [
      {
        url: "/images/geoweba_green.svg",
        alt: "Geoweba Logo",
      },
    ],
  },
};


export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // Resolve the params Promise to access the locale
  const { locale } = await params;
  return (
    <html
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <body className="min-h-full flex flex-col">
        <GoogleAnalytics gaId="G-VH1P5ZS56R" />
        <I18nProviderClient locale={locale}>
          <LocaleLayoutContent locale={locale}>{children}</LocaleLayoutContent>
        </I18nProviderClient>
      </body>
    </html>
  );
}
