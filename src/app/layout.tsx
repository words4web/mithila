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
    default: "Indian Restaurant in Dotonbori, Osaka | Mithila",
    template: `%s | ${RESTAURANT_INFO.name}`,
  },
  description:
    "Authentic Indian curry, tandoori and vegetarian dishes by India-trained chefs. Mithila Indian Restaurant, Dotonbori, Osaka. Book a table online.",
  alternates: {
    canonical: `${RESTAURANT_INFO.website}/en/`,
    languages: {
      en: `${RESTAURANT_INFO.website}/en/`,
      ja: `${RESTAURANT_INFO.website}/ja/`,
      hi: `${RESTAURANT_INFO.website}/hi/`,
      "x-default": `${RESTAURANT_INFO.website}/en/`,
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

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Mithila Indian Restaurant",
  url: "https://mithilajapan.jp/",
  telephone: "+81-6-6484-0480",
  email: "mithilaindianrestaurant@gmail.com",
  servesCuisine: "Indian",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dotonbori 1-6-14, Hiramatsu Ougiya Building 2F",
    addressLocality: "Chuo Ward, Osaka",
    postalCode: "542-0071",
    addressCountry: "JP",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "20:00",
    },
  ],
  hasMenu: "https://mithilajapan.jp/menu/",
  acceptsReservations: "True",
  sameAs: [
    "https://www.facebook.com/profile.php?id=100088326792217",
    "https://www.instagram.com/mithila_indian_restaurant_/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
      </head>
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
