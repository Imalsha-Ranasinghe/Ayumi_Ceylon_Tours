import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const headingFont = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ayumi Ceylon Tours | Discover Sri Lanka",
  description:
    "Discover the beauty of Sri Lanka with Ayumi Ceylon Tours. Explore cultural heritage, breathtaking landscapes and unforgettable travel experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth scroll-pt-24 motion-reduce:scroll-auto">
      <body
        className={`${headingFont.variable} ${bodyFont.variable} m-0 min-h-screen bg-white font-sans text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
