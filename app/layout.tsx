import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RouteProgress from "@/components/RouteProgress";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CareerShield AI — Become Layoff-Proof",
  description:
    "One AI platform to build your resume, ace interviews, optimize LinkedIn, write cover letters, and auto-apply to jobs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-deck text-white antialiased`}
      >
        <RouteProgress />
        <Navbar />
        <div className="pt-16 md:pt-[72px]">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
