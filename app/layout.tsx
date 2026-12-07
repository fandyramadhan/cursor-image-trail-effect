import type { Metadata, Viewport } from "next";
import { Oleo_Script, Nunito } from "next/font/google";
import "./globals.css";

const oleo = Oleo_Script({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-oleo",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

const TITLE = "CODESIGN — One System. Many Powerful Products.";
const DESCRIPTION =
  "One System. Many Powerful Products. Explore the CODESIGN ecosystem of products, built to work together.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s — CODESIGN" },
  description: DESCRIPTION,
  applicationName: "CODESIGN",
  keywords: ["CODESIGN", "design system", "products", "ecosystem"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "CODESIGN",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    // site: "@codesign", // set your X handle here
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#BEF9A7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oleo.variable} ${nunito.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="font-nunito antialiased">{children}</body>
    </html>
  );
}
