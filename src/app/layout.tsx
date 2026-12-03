import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Instrument_Serif, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";

// Primary UI font — clean, modern, high readability
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Display font — bold, geometric, premium feel for headings
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

// Terminal / system font — monospace for commands and system labels
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

// Serif accent font — italic highlights in headings
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Sai Vidith — AI & Backend Engineer",
  description:
    "Gouribhatla Sai Vidith builds AI systems and the infrastructure they run on: a production GPU cluster, RAG assistants, multi-agent platforms and data pipelines. Open to SDE and AI engineering roles (2027).",
  keywords: [
    "Sai Vidith",
    "Backend Engineer",
    "AI Engineer",
    "Portfolio",
    "System Design",
    "Interactive Portfolio",
    "GPU Cluster",
    "RAG",
    "Google Cloud Associate Cloud Engineer",
  ],
  authors: [{ name: "Gouribhatla Sai Vidith" }],
  creator: "Sai Vidith",
  metadataBase: new URL("https://saividith.tech"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://saividith.tech",
    siteName: "Sai Vidith",
    title: "Sai Vidith — AI & Backend Engineer",
    description:
      "I build AI systems and the infra they run on.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sai Vidith — AI & Backend Engineer",
    description: "I build AI systems and the infra they run on.",
    creator: "@saividith",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`
          ${inter.variable}
          ${spaceGrotesk.variable}
          ${jetbrainsMono.variable}
          ${instrumentSerif.variable}
          font-sans bg-[#07070a] text-text-primary antialiased
        `}
      >
        {children}
      </body>
    </html>
  );
}
