"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [isBirthday, setIsBirthday] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const now = new Date();
    const bdayStart = new Date("2026-06-19T00:00:00");
    const bdayEnd = new Date("2026-06-20T00:00:00");
    setIsBirthday(now >= bdayStart && now < bdayEnd);
  }, []);

  if (!mounted) {
    return <section className="min-h-screen" />;
  }

  if (isBirthday) {
    return (
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <div className="mb-6">
          <span className="text-6xl md:text-7xl">🎂</span>
        </div>
        <p className="text-base md:text-lg text-yellow-300/80 tracking-[0.4em] uppercase mb-6 font-light">
          ✨ Today is the day ✨
        </p>
        <h1 className="font-script text-6xl sm:text-7xl md:text-8xl lg:text-9xl gradient-text mb-4 leading-tight">
          Happy Birthday
        </h1>
        <h2 className="font-script text-5xl sm:text-6xl md:text-7xl text-pink-400 mb-10">
          Aaisha!
        </h2>
        <p className="text-base md:text-lg text-pink-200/60 max-w-md leading-relaxed">
          You make every moment magical. Here&apos;s to another beautiful year
          of you being you. 💕
        </p>
      </section>
    );
  }

  return (
    <section className="relative min-h-[70vh] md:min-h-[80vh] flex flex-col items-center justify-center px-6 text-center pt-16">
      <p className="text-[10px] sm:text-xs md:text-sm text-pink-300/50 tracking-[0.4em] uppercase mb-6 font-light">
        Counting every second until
      </p>
      <h1 className="font-script text-5xl sm:text-6xl md:text-7xl lg:text-8xl gradient-text mb-3 leading-tight">
        Aaisha&apos;s Birthday
      </h1>
      <p className="text-pink-200/40 text-base md:text-lg tracking-widest mb-8 font-light">
        June 19, 2026
      </p>

      <div className="w-20 h-[1px] divider-shimmer mb-8" />

      <p className="text-pink-200/30 text-xs sm:text-sm max-w-sm italic leading-relaxed">
        &ldquo;You are my favourite person, my favourite feeling, and my favourite everything&rdquo;
      </p>
    </section>
  );
}
