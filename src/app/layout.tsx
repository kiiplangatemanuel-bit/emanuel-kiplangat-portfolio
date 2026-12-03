import type { Metadata } from "next";
import "./globals.css";
import PortfolioAnalytics from "@/components/portfolio-analytics";

const siteUrl = "https://emanuel-kiplangat-portfolio.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Kiplangat Software Solutions | Independent Software Developer", template: "%s | Kiplangat Software Solutions" },
  description: "Kiplangat Software Solutions by Emanuel Kiplangat Kirui. Independent software development: professional websites, Java and Spring Boot applications, backend APIs, database systems and AI integrations in Kenya.",
  applicationName: "Kiplangat Software Solutions",
  keywords: ["Kiplangat Software Solutions","Emanuel Kiplangat Kirui","Independent Software Developer","Java Developer","Spring Boot","Backend Development","Web Development","AI Integration","Kenya"],
  alternates: { canonical: siteUrl },
  openGraph: { type:"website", url:siteUrl, siteName:"Kiplangat Software Solutions", title:"Kiplangat Software Solutions | Independent Software Developer", description:"Professional websites, backend systems and AI-powered software built to solve real problems.", locale:"en_KE" },
  twitter: { card:"summary_large_image", title:"Kiplangat Software Solutions | Independent Software Developer", description:"Professional websites, backend systems and AI-powered software built to solve real problems." },
  robots: { index:true, follow:true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}<PortfolioAnalytics/></body></html>;
}
