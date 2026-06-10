import type { Metadata } from "next";
import "./globals.css";
import { display, body, mono } from "@/lib/fonts";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import CursorGlow from "@/components/ui/CursorGlow";
import ScrollProgress from "@/components/ui/ScrollProgress";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import Preloader from "@/components/ui/Preloader";
import Navbar from "@/components/ui/Navbar";

export const metadata: Metadata = {
  title: "Aether — Digital Experience Studio",
  description:
    "Cinematic web experiences for brands that refuse to be ordinary. Motion design, immersive web, and creative engineering.",
  openGraph: {
    title: "Aether — Digital Experience Studio",
    description: "Cinematic web experiences for brands that refuse to be ordinary.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) inject
          attributes on <body> before React hydrates */}
      <body suppressHydrationWarning>
        <SmoothScrollProvider>
          <Preloader />
          <ScrollProgress />
          <Navbar />
          <CursorGlow />
          {children}
          <NoiseOverlay />
          <CustomCursor />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
