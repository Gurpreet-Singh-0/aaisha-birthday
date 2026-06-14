# 💕 Aaisha's Birthday Countdown

A romantic birthday countdown website with daily gift reveals and automated email notifications.

## Features

- **Real-time countdown** to June 19, 2026
- **5 mystery gifts** that unlock each day at 8 PM (June 14–18)
- **Automated emails** sent at 8 PM IST each day via Vercel Cron
- **Romantic UI** — floating hearts, twinkling stars, glassmorphism cards
- **Mobile-first responsive** design
- **Special birthday page** on June 19

---

## Quick Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Resend (email service)

1. Sign up at [resend.com](https://resend.com) (free — 100 emails/day)
2. Go to **API Keys** → Create a new key
3. Copy the key (starts with `re_`)

### 3. Create `.env` file

```bash
cp .env.example .env
```

Edit `.env`:

```env
RESEND_API_KEY=re_your_actual_key_here
CRON_SECRET=generate-a-random-secret-here
EMAIL_FROM=Birthday Surprise <onboarding@resend.dev>
```

> **Note:** `onboarding@resend.dev` works for testing. For production, [verify your own domain](https://resend.com/docs/dashboard/domains/introduction) in Resend.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "🎂 Aaisha's birthday site"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) → **Import Project** → select your repo
2. Add **Environment Variables**:
   - `RESEND_API_KEY` → your Resend key
   - `CRON_SECRET` → your secret string
   - `EMAIL_FROM` → `Birthday Surprise <onboarding@resend.dev>`
3. Click **Deploy**

### 3. Set up Cron Secret

In your Vercel project → **Settings** → **Environment Variables**, add:

```
CRON_SECRET = your-secret-here
```

Vercel automatically passes `Authorization: Bearer <CRON_SECRET>` to cron endpoints.

---

## Cron Schedule

The `vercel.json` configures a cron job:

```
"30 14 14-18 6 *"  →  2:30 PM UTC = 8:00 PM IST
```

This runs daily on **June 14–18** at **8 PM IST**, sending one gift email each day.

> ⚠️ Vercel Cron requires a **Pro plan** or higher for custom schedules. The Hobby (free) plan allows one cron at a set interval. If on the free plan, you can trigger the endpoint manually each evening.

---

## Customizing Gifts

Edit [`src/lib/gifts.ts`](src/lib/gifts.ts) to change the gift names, descriptions, and emojis:

```ts
{
  day: 1,
  date: "June 14",
  name: "Your Gift Name Here",
  description: "Your romantic description here",
  emoji: "💌",
  unlockDate: new Date("2026-06-14T20:00:00+05:30"),
}
```

---

## Timezone

The unlock times and cron schedule are set to **IST (UTC+5:30)**. To change:

- Update the `+05:30` offset in `src/lib/gifts.ts`
- Update the cron schedule in `vercel.json` (convert your 8 PM to UTC)

---

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** (styling)
- **Resend** (transactional emails)
- **Vercel Cron** (scheduled email delivery)
- **Google Fonts** — Great Vibes + Poppins
