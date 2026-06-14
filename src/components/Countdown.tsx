"use client";

import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);
  const [isOver, setIsOver] = useState(false);

  useEffect(() => {
    setMounted(true);
    const targetDate = new Date("2026-06-19T00:00:00").getTime();

    const calculate = () => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        setIsOver(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  if (isOver) {
    return (
      <section className="py-10 px-4 text-center">
        <p className="font-script text-3xl md:text-4xl gradient-text">
          🎉 The wait is over! 🎉
        </p>
      </section>
    );
  }

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="py-8 md:py-12 px-4">
      <div className="max-w-xl md:max-w-3xl mx-auto">
        <div className="grid grid-cols-4 gap-2 sm:gap-3 md:gap-5">
          {units.map((unit) => (
            <div key={unit.label} className="group">
              <div className="bg-gradient-to-br from-pink-950/40 to-purple-950/40 backdrop-blur-sm border border-pink-500/15 rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-7 text-center transition-all duration-300 group-hover:border-pink-500/30 group-hover:shadow-lg group-hover:shadow-pink-500/5">
                <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold gradient-text animate-count-pulse tabular-nums">
                  {String(unit.value).padStart(2, "0")}
                </span>
                <span className="block text-pink-300/40 text-[9px] sm:text-[10px] md:text-xs tracking-[0.2em] uppercase mt-1 sm:mt-2">
                  {unit.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
