import type { Metadata } from "next";
import { Oswald } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  weight: ["200", "300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "KALAM AHFC | Athletic Health and Fitness Center",
  description: "High-performance luxury gym for the elite.",
};

import CustomCursor from "@/components/ui/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${oswald.variable} font-oswald antialiased bg-[#0a0a0a] text-white overflow-x-hidden cursor-none`}
      >
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
