"use client";

import { useEffect, useState } from "react";

const DOOR_PATTERN = `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23D4AF37' stroke-width='0.9'%3E%3Ccircle cx='50' cy='50' r='38'/%3E%3Ccircle cx='50' cy='50' r='22'/%3E%3Cpath d='M50 6 L57 43 L94 50 L57 57 L50 94 L43 57 L6 50 L43 43 Z'/%3E%3Cpath d='M18 18 L43 43 M82 18 L57 43 M18 82 L43 57 M82 82 L57 57'/%3E%3C/g%3E%3C/svg%3E")`;

export function RoyalDoorReveal() {
  const [phase, setPhase] = useState<"closed" | "opening" | "done">("closed");

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setPhase("opening");
    });
    const timer = setTimeout(() => {
      setPhase("done");
    }, 2200);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, []);

  if (phase === "done") return null;

  const isOpening = phase === "opening";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex overflow-hidden">
      {/* Left Royal Door */}
      <div
        className={`relative h-full w-1/2 border-r-2 border-accent/80 bg-gradient-to-br from-[#071f17] via-[#0b2e22] to-[#061812] shadow-2xl transition-transform duration-[2000ms] ease-in-out ${
          isOpening ? "-translate-x-full" : "translate-x-0"
        }`}>
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: DOOR_PATTERN,
            backgroundSize: "100px 100px",
          }}
        />
        <div className="absolute inset-4 rounded-tl-[120px] border-2 border-accent/45 sm:inset-8" />
        <div className="absolute inset-7 rounded-tl-[100px] border border-accent/25 sm:inset-12" />
        {/* Half-Medallion on inner edge */}
        <div className="absolute top-1/2 right-0 flex h-28 w-14 -translate-y-1/2 items-center justify-end rounded-l-full border-2 border-r-0 border-accent/80 bg-[#071f17]/95 pr-2 shadow-lg sm:h-36 sm:w-18">
          <span className="text-xl text-accent/90 sm:text-2xl">✦</span>
        </div>
      </div>

      {/* Right Royal Door */}
      <div
        className={`relative h-full w-1/2 border-l-2 border-accent/80 bg-gradient-to-bl from-[#071f17] via-[#0b2e22] to-[#061812] shadow-2xl transition-transform duration-[2000ms] ease-in-out ${
          isOpening ? "translate-x-full" : "translate-x-0"
        }`}>
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: DOOR_PATTERN,
            backgroundSize: "100px 100px",
          }}
        />
        <div className="absolute inset-4 rounded-tr-[120px] border-2 border-accent/45 sm:inset-8" />
        <div className="absolute inset-7 rounded-tr-[100px] border border-accent/25 sm:inset-12" />
        {/* Half-Medallion on inner edge */}
        <div className="absolute top-1/2 left-0 flex h-28 w-14 -translate-y-1/2 items-center justify-start rounded-r-full border-2 border-l-0 border-accent/80 bg-[#071f17]/95 pl-2 shadow-lg sm:h-36 sm:w-18">
          <span className="text-xl text-accent/90 sm:text-2xl">✦</span>
        </div>
      </div>
    </div>
  );
}
