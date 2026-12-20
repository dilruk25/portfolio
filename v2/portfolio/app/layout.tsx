import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import SlashCursor from "@/components/cursor/SlashCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TerminalHost from "@/components/terminal/TerminalHost";
import { CONTACT_LINKS, IDENTITY } from "@/lib/portfolio-data";

const SITE_URL = "https://dilruk25.github.io/portfolio/";
const OG_IMAGE_URL = "https://dilruk25.github.io/portfolio/images/workspace-mocha.jpg";
const SEO_TITLE = "Dilruk Jayasinghe | Software Engineer";
const SEO_DESCRIPTION =
  "Backend-focused Software Engineer working with Java, Spring Boot, distributed systems, and full-stack web craft.";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dilruk25.github.io"),
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  keywords: [
    "Dilruk Jayasinghe",
    "d8l25",
    "Software Engineer",
    "Backend Engineer",
    "Java",
    "Spring Boot",
    "Microservices",
    "Distributed Systems",
    "TypeScript",
    "Next.js",
  ],
  authors: [{ name: "Dilruk Jayasinghe", url: "https://github.com/dilruk25" }],
  creator: "Dilruk Jayasinghe",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Dilruk Jayasinghe — Portfolio",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1920,
        height: 1080,
        alt: "Dilruk Jayasinghe developer workspace illustration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dilruk Jayasinghe",
  alternateName: IDENTITY.shortHandle,
  url: SITE_URL,
  jobTitle: "Software Engineer",
  description: IDENTITY.intro,
  sameAs: CONTACT_LINKS.filter((item) => !item.href.startsWith("mailto:")).map((item) => item.href),
  knowsAbout: [
    "Java",
    "Spring Boot",
    "Microservices",
    "Distributed Systems",
    "MySQL",
    "MariaDB",
    "Redis",
    "Apache Kafka",
    "RabbitMQ",
    "TypeScript",
    "React",
    "Next.js",
    "Docker",
  ],
};

// Pre-hydration script prevents dark/light flash before React mounts.
const themeInitScript = `(function(){try{var m=localStorage.getItem('portfolio-theme')||'system';var d=m==='dark'||(m==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background font-sans text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <SlashCursor />
          <TerminalHost />
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
