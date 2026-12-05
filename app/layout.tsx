import type { Metadata } from "next";
import "./globals.css";
import { OG_IMAGE, PERSON, SITE_URL } from "@/lib/site";
import { projects } from "./projects/data/projects";
import { Inter, JetBrains_Mono } from "next/font/google";
import { InteractiveGrid } from "./components/HugeInspired/InteractiveGrid";
import { Navigation } from "./components/Navigation";
import { ScrollProgress } from "./components/ScrollProgress";
import { ThemeProvider } from "./components/ThemeProvider";

// Simple feature flag to disable the animated background grid globally without removing code
const ENABLE_INTERACTIVE_GRID = false;

// Limit Inter weights to only those actually used for headings/body to reduce font payload
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

// Limit JetBrains Mono to a minimal set used in code snippets (if any appear later)
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Eren Çolak – Full Stack Developer in Istanbul",
    template: "%s | Eren Çolak",
  },
  description: PERSON.description,
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Eren Çolak – Full Stack Developer in Istanbul",
    description: PERSON.description,
    type: "profile",
    locale: "en_US",
    url: "/",
    siteName: "Eren Çolak",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eren Çolak – Full Stack Developer in Istanbul",
    description: PERSON.description,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Person + WebSite for every page; the projects with a public link are listed as the person's work.
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PERSON.name,
      url: SITE_URL,
      image: `${SITE_URL}${PERSON.image}`,
      email: `mailto:${PERSON.email}`,
      jobTitle: PERSON.jobTitle,
      description: PERSON.description,
      address: { "@type": "PostalAddress", addressLocality: "Istanbul", addressCountry: "TR" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Marmara University" },
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Spring Boot",
        "PostgreSQL",
        "Python",
        "VS Code extensions",
        "AI coding agents",
      ],
      sameAs: [PERSON.github, PERSON.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: PERSON.name,
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
    ...projects
      .filter((p) => p.liveUrl.startsWith("http"))
      .map((p) => ({
        "@type": p.slug === "paneherd" ? "SoftwareApplication" : "CreativeWork",
        name: p.title,
        description: p.description,
        url: p.liveUrl,
        ...(p.githubUrl.startsWith("http") ? { codeRepository: p.githubUrl } : {}),
        ...(p.slug === "paneherd"
          ? {
              applicationCategory: "DeveloperApplication",
              operatingSystem: "Windows, macOS, Linux",
              license: "https://opensource.org/licenses/MIT",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            }
          : {}),
        dateCreated: p.year,
        creator: { "@id": `${SITE_URL}/#person` },
      })),
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint so pages do not flash light, then dark. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('portfolio-theme')==='light'){var r=document.documentElement;r.classList.remove('dark');r.classList.add('light');r.setAttribute('data-theme','light')}}catch(e){}",
          }}
        />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme">
          {ENABLE_INTERACTIVE_GRID && <InteractiveGrid />}
          <ScrollProgress />
          <Navigation />
          {/* Structured Data JSON-LD */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(siteJsonLd),
            }}
          />
          <main className="min-h-screen relative z-10">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};
