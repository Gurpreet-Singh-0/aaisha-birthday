"use client";

import { useEffect, useState } from "react";
import { gifts, type Gift } from "@/lib/gifts";

export default function GiftSection() {
  const [now, setNow] = useState<Date>(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
    const interval = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  const isUnlocked = (gift: Gift) => now >= gift.unlockDate;

  const isToday = (gift: Gift) => {
    const d = gift.unlockDate;
    return (
      now.getFullYear() === d.getFullYear() &&
      now.getMonth() === d.getMonth() &&
      now.getDate() === d.getDate()
    );
  };

  return (
    <section className="py-12 md:py-20 px-4 sm:px-6" id="gifts">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-script text-4xl md:text-5xl text-center gradient-text mb-3">
          5 Days of Surprises
        </h2>
        <p className="text-center text-pink-300/40 mb-10 md:mb-14 text-xs sm:text-sm tracking-wide">
          A special gift delivered to you every evening at 8 PM 💝
        </p>

        <div className="space-y-3 sm:space-y-4">
          {gifts.map((gift) => {
            const unlocked = isUnlocked(gift);
            const today = isToday(gift);
            const todayNotYet = today && !unlocked;

            return (
              <div
                key={gift.day}
                className={`
                  relative overflow-hidden rounded-2xl border transition-all duration-500
                  ${
                    unlocked
                      ? "bg-gradient-to-r from-pink-950/50 to-purple-950/40 border-pink-500/25 gift-glow"
                      : todayNotYet
                      ? "bg-gradient-to-r from-amber-950/20 to-purple-950/20 border-yellow-500/20 border-pulse"
                      : "bg-white/[0.02] border-white/[0.04] hover:border-white/[0.08]"
                  }
                  backdrop-blur-sm p-4 sm:p-5 md:p-6
                `}
              >
                <div className="flex items-center gap-3 sm:gap-4 md:gap-5">
                  {/* Day Badge */}
                  <div
                    className={`
                      lock-shake flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full
                      flex items-center justify-center text-xl sm:text-2xl transition-all duration-300
                      ${
                        unlocked
                          ? "bg-gradient-to-br from-pink-600 to-rose-700 shadow-lg shadow-pink-600/20"
                          : todayNotYet
                          ? "bg-gradient-to-br from-yellow-600/80 to-amber-700/80 shadow-lg shadow-yellow-600/20"
                          : "bg-white/[0.04] border border-white/[0.06]"
                      }
                    `}
                  >
                    {unlocked ? gift.emoji : todayNotYet ? "⏳" : "🔒"}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
                      <span className="text-[10px] sm:text-xs text-pink-300/40 tracking-wider uppercase font-light">
                        Day {gift.day} — {gift.date}
                      </span>
                      {unlocked && (
                        <span className="text-[10px] sm:text-xs bg-pink-600/20 text-pink-300/80 px-2 py-0.5 rounded-full border border-pink-500/15">
                          ✓ Delivered
                        </span>
                      )}
                      {todayNotYet && (
                        <span className="text-[10px] sm:text-xs bg-yellow-600/20 text-yellow-300/80 px-2 py-0.5 rounded-full border border-yellow-500/15">
                          Today at 8 PM
                        </span>
                      )}
                    </div>
                    <h3
                      className={`text-base sm:text-lg md:text-xl font-semibold truncate ${
                        unlocked ? "text-white" : "text-white/20"
                      }`}
                    >
                      {unlocked ? gift.name : "??? Mystery Gift ???"}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm mt-0.5 sm:mt-1 line-clamp-2 ${
                        unlocked ? "text-pink-200/60" : "text-white/10"
                      }`}
                    >
                      {unlocked
                        ? gift.description
                        : "This gift will be revealed soon..."}
                    </p>
                  </div>
                </div>

                {/* Decorative corner glow for unlocked gifts */}
                {unlocked && (
                  <div className="absolute -top-4 -right-4 w-28 h-28 bg-pink-500/[0.07] rounded-full blur-2xl" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
