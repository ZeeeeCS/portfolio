import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/Button";
import { VoiceIntroduction } from "@/components/VoiceIntroduction";

/**
 * Home: hero with name, role, value proposition.
 * CTA: "Talk to my AI assistant" (opens Botpress when widget is loaded).
 * Optional: voice introduction via ElevenLabs.
 */
export default function HomePage() {
  return (
    <div className="section-container">
      <section className="py-12 md:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
          {siteConfig.name}
        </h1>
        <p className="mt-2 text-xl text-neutral-600">{siteConfig.role}</p>
        <p className="mt-4 max-w-2xl text-neutral-700">
          {siteConfig.tagline}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="#chat" variant="primary">
            Talk to my AI assistant
          </Button>
          <VoiceIntroduction />
        </div>
        <p id="chat" className="mt-6 text-sm text-neutral-500">
          Use the chat bubble in the corner to ask my AI assistant about my
          projects and experience.
        </p>
      </section>
    </div>
  );
}
