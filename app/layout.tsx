import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScrolling from "@/components/SmoothScrolling";
import CustomCursor from "@/components/ui/CustomCursor";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050505",
};

export const metadata: Metadata = {
  title: "AdyGuru | Premium Performance Marketing Agency",
  description:
    "AdyGuru is an elite performance marketing agency helping ambitious brands scale faster through data-driven campaigns, Meta Ads, Google Ads, and conversion rate optimization.",
  icons: {
    icon: "/Favicon.png",
  },
  keywords: [
    "AdyGuru",
    "Performance Marketing Agency",
    "Meta Ads",
    "Google Ads",
    "Lead Generation",
    "Conversion Rate Optimization",
    "Digital Advertising"
  ],
  authors: [{ name: "AdyGuru" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="min-h-screen bg-[#050505] text-white flex flex-col antialiased selection:bg-[#D4AF37] selection:text-black">
        <SmoothScrolling>
          <CustomCursor />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </SmoothScrolling>
      </body>
    </html>
  );
}
