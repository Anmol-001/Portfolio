import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
        width: 1734,
        height: 907,
        alt: "Anmol Kumar — AI products, real-time systems, and full-stack engineering",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
