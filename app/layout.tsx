import type { Metadata } from "next";
import { Geist_Mono, Space_Grotesk } from "next/font/google";
import NoiseOverlay from "@/components/NoiseOverlay";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kak — Backend & Systems Engineer",
  description:
    "Portfolio of Kak, B.Tech IT student specialising in backend engineering, distributed systems, and competitive programming.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <NoiseOverlay />
        {children}
      </body>
    </html>
  );
}
