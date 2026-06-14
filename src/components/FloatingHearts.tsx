"use client";

import { useEffect, useState } from "react";

const emojis = ["❤️", "💕", "💗", "💖", "💝", "🌹", "✨", "💫", "🩷"];

interface HeartData {
  id: number;
  emoji: string;
  left: number;
  duration: number;
  delay: number;
  size: number;
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<HeartData[]>([]);

  useEffect(() => {
    const generated: HeartData[] = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      left: Math.random() * 100,
      duration: 10 + Math.random() * 15,
      delay: Math.random() * 20,
      size: 10 + Math.random() * 18,
    }));
    setHearts(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="heart-float"
          style={{
            left: `${h.left}%`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            fontSize: `${h.size}px`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}
