"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurant";
import { ROUTES } from "@/constants/routes";
import { NavLinks } from "@/components/navigation/NavLinks";
import { BookTableButton } from "@/components/navigation/BookTableButton";
import { LanguageSwitcher } from "@/components/navigation/LanguageSwitcher";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        isScrolled
          ? "border-white/10 bg-primary/95 py-2.5 shadow-lg backdrop-blur-md"
          : "border-transparent bg-primary/90 py-3.5 backdrop-blur-sm"
      }`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={ROUTES.HOME}
          onClick={(e) => {
            if (pathname === ROUTES.HOME) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="group flex items-center gap-2.5 text-white transition-colors">
          <Image
            src="/img/brand/logo.webp"
            alt={RESTAURANT_INFO.shortName}
            width={96}
            height={96}
            className="h-20 w-20 rounded-full object-cover transition-transform group-hover:scale-105 sm:h-24 sm:w-24"
            priority
          />
          <span className="whitespace-nowrap font-serif text-xl font-bold tracking-wider text-accent">
            <span className="sm:hidden">MITHILA</span>
            <span className="hidden sm:inline">
              {RESTAURANT_INFO.shortName}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          <NavLinks />
          <div className="h-5 w-px bg-white/15" />
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <BookTableButton />
          </div>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <Link
            href={ROUTES.CONTACT}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-white/90 transition-all hover:border-accent/50 hover:bg-white/10 hover:text-accent">
            <Phone className="h-3.5 w-3.5" />
            <span>Contact</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
