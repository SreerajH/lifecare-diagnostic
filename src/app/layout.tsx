import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import { clinic } from "@/lib/clinic";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(clinic.url),
  title:
    "Lifecare Diagnostic Centre | Lab & Scans in JS Nagar, Nandini Layout, Bengaluru",
  description:
    "Lifecare Diagnostic Centre in Nandini Layout, Bengaluru. Digital X-ray, ultrasound scanning, blood and lab tests, full health checkups and pre-employment / PLI checkups. Accurate reports, on time. Rated 5.0 from 162 reviews.",
  keywords: [
    "diagnostic centre Nandini Layout",
    "lab tests JS Nagar Bengaluru",
    "X-ray Bengaluru",
    "ultrasound scan Nandini Layout",
    "health checkup Bengaluru",
    "pre-employment checkup",
    "PLI checkup",
  ],
  openGraph: {
    title: "Lifecare Diagnostic Centre | Lab & Scans, Nandini Layout, Bengaluru",
    description:
      "Accurate reports, on time. Digital X-ray, ultrasound, lab tests and health checkups. Rated 5.0 from 162 reviews.",
    url: clinic.url,
    siteName: clinic.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/storefront.jpg", width: 725, height: 725, alt: clinic.name }],
  },
  alternates: { canonical: clinic.url },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DiagnosticLab",
  name: clinic.name,
  url: clinic.url,
  telephone: clinic.phone,
  image: `${clinic.url}/images/storefront.jpg`,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: clinic.address.line1,
    addressLocality: "Nandini Layout, Bengaluru",
    addressRegion: clinic.address.state,
    postalCode: clinic.address.zip,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: clinic.geo.lat,
    longitude: clinic.geo.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:00",
      closes: "21:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "07:00",
      closes: "16:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: clinic.rating,
    reviewCount: clinic.reviews,
    bestRating: "5",
    worstRating: "1",
  },
  paymentAccepted: "Debit cards, NFC mobile payments",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable} font-body antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
