import type { Metadata, Viewport } from "next";
import { Inter, Pixelify_Sans, Press_Start_2P } from "next/font/google";
import { eventContent } from "@/content/event";
import "./globals.css";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
  display: "swap",
});

const pixelifySans = Pixelify_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-pixelify",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(eventContent.meta.siteUrl),
  title: eventContent.meta.title,
  description: eventContent.meta.description,
  keywords: [...eventContent.meta.keywords],
  openGraph: {
    type: "website",
    title: eventContent.meta.title,
    description: eventContent.meta.description,
    siteName: eventContent.brand.name,
  },
  twitter: {
    card: "summary_large_image",
    title: eventContent.meta.title,
    description: eventContent.meta.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0E1220",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${pressStart2P.variable} ${pixelifySans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0E1220] text-[#F4F7FF] selection:bg-[#4AEDD9] selection:text-[#090C16]">
        {children}
      </body>
    </html>
  );
}
