import type { Metadata, Viewport } from "next";
import { Libre_Caslon_Text } from "next/font/google";
import localFont from "next/font/local";
import { SerwistProvider } from "@serwist/turbopack/react";
import { InstallPrompt } from "@/components/InstallPrompt";
import "./globals.css";

const caslon = Libre_Caslon_Text({
  subsets: ["latin"],
  variable: "--font-caslon",
  weight: ["400", "700"],
});

const engry = localFont({
  src: "../public/fonts/Engry.ttf",
  variable: "--font-engry",
  display: "swap",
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
  themeColor: "#082235",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${caslon.variable} ${engry.variable} h-full antialiased`}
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
