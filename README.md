# Data Scientist / AI Engineer Portfolio

A minimal, production-ready personal portfolio site built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. Designed for a data-science aesthetic: clean typography, neutral colors, and clarity over decoration.

## Tech Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Deployment:** Vercel-ready
- **AI Chatbot:** Botpress (embedded widget)
- **Voice intro:** ElevenLabs (optional, via API route)

## Project Structure

```
portfolio/
├── src/
│   ├── app/                    # App Router pages and layout
│   │   ├── layout.tsx          # Root layout (Header, Footer, Botpress)
│   │   ├── page.tsx            # Home (hero, CTA, voice intro)
│   │   ├── globals.css
│   │   ├── projects/page.tsx
│   │   ├── skills/page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   └── api/
│   │       └── voice-intro/     # ElevenLabs TTS (server-side API key)
│   ├── components/             # Reusable UI
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Button.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── BotpressWidget.tsx
│   │   └── VoiceIntroduction.tsx
│   ├── data/                   # Content and config
│   │   ├── site.ts             # Nav, contact, site config
│   │   ├── projects.ts
│   │   └── skills.ts
│   └── types/
│       └── index.ts
├── .env.example
├── tailwind.config.ts
├── next.config.js
└── package.json
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment variables**

   Copy `.env.example` to `.env.local` and set:

   - `NEXT_PUBLIC_BOTPRESS_BOT_ID` — Botpress bot ID (optional; widget only loads if set).
   - `ELEVENLABS_API_KEY` — ElevenLabs API key (server-only; for voice intro).
   - `NEXT_PUBLIC_ELEVENLABS_VOICE_ID` — Voice ID for the intro (optional).

3. **Run development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

4. **Build for production**

   ```bash
   npm run build
   npm start
   ```

## Customization

- **Content:** Edit `src/data/site.ts`, `src/data/projects.ts`, and `src/data/skills.ts` for your name, role, projects, and skills.
- **About:** Edit `src/app/about/page.tsx` for your bio.
- **Contact:** Update links in `src/data/site.ts` (`contactLinks`).
- **SEO:** Metadata is set in `src/app/layout.tsx` and each page’s `metadata` export.

## Design Notes

- **No flashy animations or heavy gradients** — minimal, data-science oriented.
- **Simple typography** — Inter (sans), JetBrains Mono (mono).
- **Responsive** — section container and grids adapt to small/large screens.
- **SEO-friendly** — semantic HTML, meta titles/descriptions per page.

## Deployment (Vercel)

1. Push the repo to GitHub.
2. Import the project in [Vercel](https://vercel.com); use the default Next.js preset.
3. Add the same env vars in Vercel (Project → Settings → Environment Variables).

## License

MIT.
