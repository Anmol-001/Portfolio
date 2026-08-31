import type { Metadata } from "next";
import { JetBrains_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Anmol Kumar — Software Engineer",
  description:
    "Portfolio of Anmol Kumar, a software engineer building AI products, collaborative systems, and developer tools.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    title: "Anmol Kumar — Software Engineer",
    description:
      "AI products, real-time systems, developer tools, and full-stack engineering.",
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 909,
        alt: "Anmol Kumar — AI products, real-time systems, and full-stack engineering in a retro computing interface",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anmol Kumar — Software Engineer",
    description:
      "AI products, real-time systems, developer tools, and full-stack engineering.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jetBrainsMono.variable} ${pressStart.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
