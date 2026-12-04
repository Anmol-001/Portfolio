import type { Metadata } from "next";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://portfolio.anmolkumar562003.workers.dev";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anmol Kumar",
  jobTitle: "Software Engineer",
  url: SITE_URL,
  email: "mailto:anmolkumar2003.work@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Bharati Vidyapeeth College of Engineering, Pune",
  },
  sameAs: [
    "https://github.com/Anmol-001",
    "https://www.linkedin.com/in/anmol-kumar-17a292137/",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Anmol Kumar — Software Engineer",
  description:
    "Portfolio of Anmol Kumar, a software engineer building AI products, collaborative systems, and developer tools.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      {
        url: "/anmol-kumar-introduction.jpg",
        type: "image/jpeg",
      },
    ],
    shortcut: "/anmol-kumar-introduction.jpg",
    apple: [
      {
        url: "/anmol-kumar-introduction.jpg",
        type: "image/jpeg",
      },
    ],
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Anmol Kumar",
    locale: "en_IN",
    title: "Anmol Kumar — Software Engineer",
    description:
      "AI products, real-time systems, developer tools, and full-stack engineering.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Anmol Kumar — AI products, real-time systems, and full-stack engineering in a retro computing interface",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anmol Kumar — Software Engineer",
    description:
      "AI products, real-time systems, developer tools, and full-stack engineering.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* Apply the saved theme before first paint so dark-mode visitors don't see a light flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{document.documentElement.dataset.theme=localStorage.getItem("portfolio-theme")==="dark"?"dark":"light"}catch(e){}',
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
