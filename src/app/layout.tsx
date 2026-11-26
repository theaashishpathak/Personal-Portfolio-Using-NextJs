import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aashish Pathak — Software Developer & WordPress Specialist",
  description:
    "Portfolio of Aashish Pathak, Software Developer specializing in WordPress development, full-stack React, Next.js, and modern web architectures.",
  keywords: [
    "Aashish Pathak",
    "Software Developer",
    "WordPress Developer",
    "Next.js Developer",
    "React Developer",
    "Frontend Engineer",
    "Full-Stack Developer"
  ],
  authors: [{ name: "Aashish Pathak" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aashishpathak.dev",
    title: "Aashish Pathak — Software Developer",
    description:
      "Turning Ideas Into Impact. Software Developer focused on WordPress and modern web technologies.",
    siteName: "Aashish Pathak Portfolio"
  },
  twitter: {
    card: "summary_large_image",
    title: "Aashish Pathak — Software Developer",
    description: "Turning Ideas Into Impact. Software Developer focused on WordPress and modern web technologies."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#020706] text-[#f8fafc] flex flex-col antialiased selection:bg-[#00f5a0] selection:text-[#020706]">
        <Header />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
