import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Behaviour Change Engine | Evidence-Based Weight Management",
  description:
    "A behaviour change platform combining GLP-1 medication with the COM-B model to deliver lasting weight management. We don't just prescribe medication — we reprogram behaviour.",
  keywords: [
    "behaviour change",
    "weight management",
    "GLP-1",
    "COM-B model",
    "semaglutide",
    "tirzepatide",
    "obesity treatment",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#FAFAF9] text-[#1E293B] font-sans">
        {children}
      </body>
    </html>
  );
}
