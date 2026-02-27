import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import { PageTransition } from "@/components/Transitions";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WorkWell+ | Preventive Digital Wellness for Desk Workers",
  description: "A preventive digital wellness platform designed to eliminate chronic pain, build movement habits, and optimize your desk life.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} antialiased`}>
        <AppProvider>
          <PageTransition>
            {children}
          </PageTransition>
        </AppProvider>
      </body>
    </html>
  );
}
