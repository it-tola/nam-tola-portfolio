import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { profile } from "@/data/profile";
import personalLogo from "@/assets/my-personal-logo.jpeg";
import localFont from "next/font/local";

const caveat = localFont({
  src: "./fonts/Caveat,Inter,JetBrains_Mono,Kantumruy_Pro,Roboto/Caveat/Caveat-VariableFont_wght.ttf",
  variable: "--font-caveat",
  display: "swap",
});
import "./globals.css";

// const caveat = Caveat({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-caveat" });
const source = Source_Sans_3({ subsets: ["latin"], variable: "--font-source" });

const siteUrl = profile.website;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: personalLogo.src,
    shortcut: personalLogo.src,
    apple: personalLogo.src,
  },
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.tagline,
  keywords: [
    "Nam Tola",
    "Full-Stack Developer",
    "Software Engineer",
    "Cambodia Developer",
    "Phnom Penh",
    "Spring Boot",
    "Vue.js",
    "Angular",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${profile.name} | ${profile.role}`,
    description: profile.tagline,
    siteName: `${profile.name} Portfolio`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.role}`,
    description: profile.tagline,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "SGQEygNUBnoaQ4mOFiLRQytESdJJ6sP5FRXEWFLsF0U",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location,
      addressCountry: "KH",
    },
    sameAs: profile.socials.map((s) => s.href),
  };

  return (
    <html lang="en" className={`${caveat.variable} ${source.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="motion-page relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
