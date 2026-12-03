import type { Metadata } from "next";
import "./globals.css";
import PortfolioAnalytics from "@/components/portfolio-analytics";

const siteUrl = "https://emanuel-kiplangat-portfolio.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "NEXORA by Emanuel Kirui | Software Engineering", template: "%s | NEXORA by Emanuel Kirui" },
  description: "NEXORA by Emanuel Kirui — software engineering with purpose. Explore backend systems, web applications, AI integration and cloud-focused projects by Emanuel Kiplangat Kirui.",
  applicationName: "NEXORA by Emanuel Kirui",
  keywords: ["NEXORA","NEXORA by Emanuel Kirui","Emanuel Kiplangat Kirui","Software Engineer","Java Developer","Spring Boot","Backend Engineering","Web Development","AI Integration","Cloud Engineering","Kenya"],
  alternates: { canonical: siteUrl },
  openGraph: { type:"website", url:siteUrl, siteName:"NEXORA by Emanuel Kirui", title:"NEXORA by Emanuel Kirui | Software Engineering", description:"Technology built with purpose. Backend systems, web applications, AI integration and cloud-focused engineering.", locale:"en_KE" },
  twitter: { card:"summary_large_image", title:"NEXORA by Emanuel Kirui | Software Engineering", description:"Technology built with purpose. Backend systems, web applications, AI integration and cloud-focused engineering." },
  robots: { index:true, follow:true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}<PortfolioAnalytics/></body></html>;
}
