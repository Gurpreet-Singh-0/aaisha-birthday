import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import GiftSection from "@/components/GiftSection";
import FloatingHearts from "@/components/FloatingHearts";
import StarField from "@/components/StarField";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <StarField />
      <FloatingHearts />

      <div className="relative z-10">
        <Hero />
        <Countdown />

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 py-6">
          <div className="h-[1px] w-16 md:w-32 bg-gradient-to-r from-transparent to-pink-500/30" />
          <span className="text-pink-400/60 text-xl">💝</span>
          <div className="h-[1px] w-16 md:w-32 bg-gradient-to-l from-transparent to-pink-500/30" />
        </div>

        <GiftSection />

        {/* Love Message */}
        <section className="py-20 px-6 text-center">
          <div className="max-w-lg mx-auto">
            <p className="font-script text-4xl md:text-5xl gradient-text mb-8">
              For My Aaisha
            </p>
            <p className="text-pink-200/50 text-sm md:text-base leading-[1.9] tracking-wide">
              Every sunrise reminds me of your smile, every star in the sky
              reminds me of the sparkle in your eyes. You are my today and all
              of my tomorrows. Happy Birthday to the one who makes my world
              beautiful just by being in it.
            </p>
            <div className="mt-10 text-3xl">💕</div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center border-t border-pink-500/10">
          <p className="text-pink-300/25 text-[10px] md:text-xs tracking-[0.35em] uppercase">
            Made with ❤️ for the love of my life
          </p>
        </footer>
      </div>
    </main>
  );
}
