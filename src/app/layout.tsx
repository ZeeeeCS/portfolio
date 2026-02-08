import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BotpressWidget } from "@/components/BotpressWidget";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

/**
 * Root layout: shared Header, Footer, and Botpress widget.
 * Fonts chosen for clean, readable typography (data-science aesthetic).
 */
export const metadata: Metadata = {
  title: {
    default: "Data Scientist & AI Engineer | Portfolio",
    template: "%s | Data Scientist Portfolio",
  },
  description:
    "Personal portfolio of a Data Scientist and AI Engineer. Projects, skills, and contact.",
  openGraph: {
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BotpressWidget />
      </body>
    </html>
  );
}
