import type { Metadata, Viewport } from "next";
import { Geist, Newsreader } from "next/font/google";
import "./coming-soon.css";

const newsreader = Newsreader({
  variable: "--font-cs-serif",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-cs-sans",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Coming soon",
  description: "Stay tuned.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-snippet": 0,
    },
  },
  openGraph: {
    title: "Coming soon",
    description: "Stay tuned.",
    type: "website",
    images: [],
  },
  twitter: {
    card: "summary",
    title: "Coming soon",
    description: "Stay tuned.",
    images: [],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF8F4",
};

export default function ComingSoonLayout({
  children,
}: LayoutProps<"/coming-soon">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${geist.variable} cs-html`}
    >
      <body className="cs-body">{children}</body>
    </html>
  );
}
