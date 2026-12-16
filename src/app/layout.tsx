import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { RoyalDoorReveal } from "@/components/RoyalDoorReveal";
import { CartProvider } from "@/components/CartContext";
import { LanguageProvider } from "@/components/LanguageContext";
import { Navbar } from "@/components/navigation/Navbar";
import { BottomNav } from "@/components/navigation/BottomNav";
import { Footer } from "@/components/Footer";
import { FloatingOrderButton } from "@/components/FloatingOrderButton";
import { RESTAURANT_INFO } from "@/data/restaurant";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${RESTAURANT_INFO.name} | Authentic Indian Food in Osaka`,
    template: `%s | ${RESTAURANT_INFO.name}`,
  },
  description: RESTAURANT_INFO.description,
  alternates: {
    canonical: `${RESTAURANT_INFO.website}/en`,
    languages: {
      en: `${RESTAURANT_INFO.website}/en`,
      ja: `${RESTAURANT_INFO.website}/ja`,
      hi: `${RESTAURANT_INFO.website}/hi`,
      "x-default": `${RESTAURANT_INFO.website}/en`,
    },
  },
  keywords: [
    "mithila",
    "mithila indian restaurant",
    "indian food osaka",
    "dotonbori indian curry",
    "best indian restaurant japan",
    "takeaway indian food osaka",
  ],
  openGraph: {
    title: RESTAURANT_INFO.name,
    description: RESTAURANT_INFO.description,
    url: RESTAURANT_INFO.website,
    siteName: RESTAURANT_INFO.name,
    locale: "en_JP",
    type: "website",
  },
  icons: {
    icon: "/img/brand/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="min-h-screen overflow-x-hidden bg-surface pb-16 font-sans text-slate-900 antialiased lg:pb-0">
        <RoyalDoorReveal />
        <LanguageProvider>
          <CartProvider>
            <Navbar />
            <main className="overflow-x-clip">{children}</main>
            <Footer />
            <FloatingOrderButton />
            <BottomNav />
            <Toaster position="top-right" richColors />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
