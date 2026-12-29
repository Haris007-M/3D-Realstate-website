import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { brand } from "@/lib/content";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: `${brand.light}${brand.bold} | Build Your Future`,
  description: "Find your dream home with our wide range of properties.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${poppins.variable}`}>
      {/* Browser extensions such as ColorZilla add attributes to body before React loads. */}
      <body suppressHydrationWarning className="bg-paper font-sans text-black antialiased">{children}</body>
    </html>
  );
}
