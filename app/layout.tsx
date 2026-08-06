import type { Metadata, Viewport } from "next";
import { Fraunces, Space_Grotesk } from "next/font/google";
import { SerwistProvider } from "@serwist/turbopack/react";
import { InstallPrompt } from "@/components/InstallPrompt";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: "variable",
  axes: ["SOFT", "WONK"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "NonStop — Hamilton Soundboard",
  description: "A shareable, installable soundboard for Hamilton audio clips.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "NonStop",
  },
  icons: {
    icon: "/favicon-32.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1F1F1C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SerwistProvider swUrl="/serwist/sw.js">
          {children}
          <InstallPrompt />
        </SerwistProvider>
      </body>
    </html>
  );
}
