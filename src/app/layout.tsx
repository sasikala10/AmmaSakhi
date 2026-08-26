import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { MaternalProvider } from "@/lib/store/maternalStore";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "AmmaSakhi — AI-Powered Care for Every Stage of Motherhood",
  description: "Multilingual AI maternal care platform supporting mothers and doctors across Pregnancy, Delivery, Postpartum, Breastfeeding, Nutrition, and Recovery.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <LanguageProvider>
          <MaternalProvider>
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </MaternalProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
