import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, JetBrains_Mono, Playfair_Display, Quicksand } from "next/font/google";
import { Providers } from "@/components/Providers";
import { education, profile } from "@/data/profile";
import { skills } from "@/data/skills";
import "./globals.css";

const handwriting = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-handwriting",
});

const rounded = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rounded",
});

const nameSerif = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["600", "700"],
  variable: "--font-name-serif",
});

const cardSerif = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-card-serif",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-jb",
});

const title = `${profile.name} · ${profile.title}`;
const description = `${profile.name} is a ${profile.title} in ${profile.location} with 4+ years building ETL pipelines (Azure Data Factory, SSIS, SQL Server, Python, dbt) and Power BI and Tableau dashboards.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  applicationName: profile.name,
  keywords: [
    profile.name,
    "Divyasree",
    "Vemula",
    "Data Engineer",
    "Data Analyst",
    "BI Developer",
    "Winnipeg",
    "Canada",
    "Azure Data Factory",
    "SSIS",
    "SQL",
    "Python",
    "GenAI",
    "portfolio",
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  alternates: { canonical: "./" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "profile",
    url: "./",
    siteName: profile.name,
    title,
    description,
    locale: "en_CA",
    firstName: "Divyasree",
    lastName: "Vemula",
    images: [{ url: "og.png", width: 1200, height: 630, alt: `${profile.name}, ${profile.title}` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["og.png"] },
  verification: profile.googleVerification ? { google: profile.googleVerification } : undefined,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#d9e7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#081326" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${profile.siteUrl}#person`,
      name: profile.name,
      alternateName: ["Divyasree", "Divya Vemula"],
      givenName: "Divyasree",
      familyName: "Vemula",
      jobTitle: profile.title,
      description: profile.summary,
      url: profile.siteUrl,
      image: new URL("divyasree-storybook.png", profile.siteUrl).href,
      email: `mailto:${profile.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Winnipeg", addressRegion: "MB", addressCountry: "CA" },
      sameAs: [profile.linkedin, profile.github],
      alumniOf: education
        .filter((e) => !e.period.startsWith("now"))
        .map((e) => ({ "@type": "CollegeOrUniversity", name: e.place.split(",")[0] })),
      knowsAbout: skills.map((s) => s.name),
    },
    {
      "@type": "WebSite",
      "@id": `${profile.siteUrl}#website`,
      url: profile.siteUrl,
      name: profile.name,
      inLanguage: "en",
      author: { "@id": `${profile.siteUrl}#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${handwriting.variable} ${rounded.variable} ${nameSerif.variable} ${cardSerif.variable} ${mono.variable}`}
    >
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
