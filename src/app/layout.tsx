import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { profile } from "@/data/profile";
import "./globals.css";


const caveat = localFont({
  src: "./fonts/Caveat/Caveat-VariableFont_wght.woff2",
  variable: "--font-caveat",
  weight: "400 700",
  display: "swap",
});

const inter = localFont({
  src: [
    {
      path: "./fonts/Inter/Inter-VariableFont_opsz,wght.ttf",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/Inter/Inter-Italic-VariableFont_opsz,wght.ttf",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    {
      path: "./fonts/JetBrains_Mono/JetBrainsMono-VariableFont_wght.ttf",
      weight: "100 800",
      style: "normal",
    },
    {
      path: "./fonts/JetBrains_Mono/JetBrainsMono-Italic-VariableFont_wght.ttf",
      weight: "100 800",
      style: "italic",
    },
  ],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const kantumruy = localFont({
  src: [
    {
      path: "./fonts/Kantumruy_Pro/KantumruyPro-VariableFont_wght.ttf",
      weight: "100 700",
      style: "normal",
    },
    {
      path: "./fonts/Kantumruy_Pro/KantumruyPro-Italic-VariableFont_wght.ttf",
      weight: "100 700",
      style: "italic",
    },
  ],
  variable: "--font-kantumruy",
  display: "swap",
});

const roboto = localFont({
  src: [
    {
      path: "./fonts/Roboto/Roboto-VariableFont_wdth,wght.ttf",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/Roboto/Roboto-Italic-VariableFont_wdth,wght.ttf",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-roboto",
  display: "swap",
});

const siteUrl = profile.website;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/favicon.jpg",
    shortcut: "/favicon.jpg",
    apple: "/favicon.jpg",
  },
  title: {
    default: profile.name,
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
    title: profile.name,
    description: profile.tagline,
    siteName: `${profile.name} Portfolio`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: profile.name,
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
    <html
      lang="en"
      className={`${caveat.variable} ${inter.variable} ${jetbrainsMono.variable} ${kantumruy.variable} ${roboto.variable}`}
    >
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
