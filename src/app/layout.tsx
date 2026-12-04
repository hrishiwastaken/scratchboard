import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import IntroOverlay from "../components/IntroOverlay";
import { SITE_URL } from "@/lib/site";

const cormorant = localFont({
  src: [
    { path: "./fonts/CormorantGaramond.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/CormorantGaramond-Italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const dmsans = localFont({
  src: "./fonts/DMSans.woff2",
  variable: "--font-dm-sans",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "The Brain Tea | Pune Therapy Clinic",
  description:
    "A compassionate, safe, and professional mental health practice in Pune, supporting individuals, couples, and families through evidence-based psychotherapy.",
  keywords: [
    "therapy clinic Pune",
    "mental health clinic Pune",
    "couples therapy Pune",
    "family therapy Pune",
    "psychotherapy Pune",
  ],
  metadataBase: new URL(SITE_URL),
  ...(process.env.META_DOMAIN_VERIFICATION ? { verification: { other: { "facebook-domain-verification": process.env.META_DOMAIN_VERIFICATION } } } : {}),
  icons: {
    icon: [{ url: "/tbt-logo.png", type: "image/png" }],
    shortcut: "/tbt-logo.png",
    apple: "/tbt-logo.png",
  },
  openGraph: {
    title: "The Brain Tea | Pune Therapy Clinic",
    description:
      "Compassionate, safe, and professional mental health support in Pune for individuals, couples, and families.",
    images: [{ url: "/social-share.jpg", width: 1200, height: 630, alt: "The Brain Tea counselling space" }],
    siteName: "The Brain Tea",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "The Brain Tea | Pune Therapy Clinic",
    description:
      "Evidence-based psychotherapy in Pune for individuals, couples, and families.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "LocalBusiness"],
    name: "The Brain Tea",
    url: SITE_URL,
    logo: `${SITE_URL}/tbt-logo.png`,
    email: "admin@thebraintea.co.in",
    telephone: "+91-93098-33817",
    address: { "@type": "PostalAddress", streetAddress: "Flat No. 8, 5th Floor, Abhimanshree Apartments 2, above ICICI Direct, Sakal Nagar", addressLocality: "Aundh, Pune", addressRegion: "Maharashtra", postalCode: "411008", addressCountry: "IN" },
    geo: { "@type": "GeoCoordinates", latitude: 18.54569, longitude: 73.81698 },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "20:00" }, { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "10:00", closes: "16:00" }],
    sameAs: ["https://www.instagram.com/thebraintea.community"],
    description:
      "A compassionate, safe, and professional mental health practice in Pune, dedicated to supporting individuals, couples, and families through evidence-based psychotherapy.",
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${dmsans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="bg-ivory text-charcoal min-h-screen flex flex-col justify-between">
        <div role="note" style={{ background: "#1e3b3a", color: "white", padding: "10px 16px", textAlign: "center", fontSize: "14px", position: "relative", zIndex: 100 }}>
          Visual preview only — sample data; nothing is saved or sent.{" "}
          <a href="/admin" style={{ textDecoration: "underline", marginInline: 6 }}>Admin</a>
          <a href="/reception" style={{ textDecoration: "underline", marginInline: 6 }}>Reception</a>
          <a href="/therapist" style={{ textDecoration: "underline", marginInline: 6 }}>Consultant</a>
        </div>
        <IntroOverlay />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
