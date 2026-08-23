import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anurag Yadhuvashi | Premium Online Coaching",
  description: "Personalized online fitness coaching, custom nutrition, and accountability to transform your physique.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} font-sans antialiased min-h-[100dvh] flex flex-col bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
