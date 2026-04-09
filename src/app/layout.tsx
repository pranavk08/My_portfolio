import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Pranav Kamble | Java Full Stack Developer",
  description: "I build scalable backend systems and modern web applications. Portfolio of Pranav Kamble, Computer Science Engineering student.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-[#0a0a0c] text-white min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
