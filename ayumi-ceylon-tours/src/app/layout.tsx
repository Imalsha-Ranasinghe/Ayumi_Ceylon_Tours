import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import ChatWidget from "@/components/chat-widget";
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
  title: "Sri Lanka Tours | Ayumi Ceylon Tours",
  description: "Plan a private Sri Lanka journey through heritage, tea country, wildlife and beaches.",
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
        <ChatWidget />
      </body>
    </html>
  );
}
