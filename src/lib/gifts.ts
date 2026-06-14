export interface Gift {
  day: number;
  date: string;
  name: string;
  description: string;
  emoji: string;
  unlockDate: Date;
}

export const gifts: Gift[] = [
  {
    day: 1,
    date: "June 15",
    name: "Silver Necklace",
    description:
      "A delicate silver necklace that shines almost as bright as your smile ✨",
    emoji: "✨",
    unlockDate: new Date("2026-06-15T20:00:00+05:30"),
  },
  {
    day: 2,
    date: "June 16",
    name: "Diary",
    description:
      "A beautiful diary to pen down your thoughts, dreams, and our memories together 📖",
    emoji: "📖",
    unlockDate: new Date("2026-06-16T20:00:00+05:30"),
  },
  {
    day: 3,
    date: "June 17",
    name: "Bluetooth Speaker",
    description:
      "So our favourite songs can follow you everywhere you go 🎵",
    emoji: "🎵",
    unlockDate: new Date("2026-06-17T20:00:00+05:30"),
  },
  {
    day: 4,
    date: "June 18",
    name: "Personalized Table Stand",
    description:
      "A custom table stand with our special moments — so you see us every day 🖼️",
    emoji: "🖼️",
    unlockDate: new Date("2026-06-18T20:00:00+05:30"),
  },
  {
    day: 5,
    date: "June 19",
    name: "Personalized Song",
    description:
      "A song written and made just for you — because you deserve your own melody 🎶",
    emoji: "🎶",
    unlockDate: new Date("2026-06-19T00:00:00+05:30"),
  },
];
