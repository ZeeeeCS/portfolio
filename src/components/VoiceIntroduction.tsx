"use client";

import { useState, useCallback } from "react";

/**
 * Optional voice introduction using ElevenLabs.
 * Requires NEXT_PUBLIC_ELEVENLABS_VOICE_ID and ELEVENLABS_API_KEY in env.
 * Plays a short intro when user clicks "Play introduction".
 * API key is used server-side only via a route handler to avoid exposing it.
 */
const VOICE_ID = process.env.NEXT_PUBLIC_ELEVENLABS_VOICE_ID;

interface VoiceIntroductionProps {
  className?: string;
}

export function VoiceIntroduction({ className = "" }: VoiceIntroductionProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "playing" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handlePlay = useCallback(async () => {
    if (!VOICE_ID) {
      setStatus("error");
      setErrorMessage("Voice introduction is not configured.");
      return;
    }
    setStatus("loading");
    setErrorMessage(null);
    try {
      const res = await fetch("/api/voice-intro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ voiceId: VOICE_ID }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Request failed: ${res.status}`);
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.onplay = () => setStatus("playing");
      audio.onended = () => {
        setStatus("idle");
        URL.revokeObjectURL(url);
      };
      audio.onerror = () => {
        setStatus("error");
        setErrorMessage("Playback failed.");
        URL.revokeObjectURL(url);
      };
      await audio.play();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }, []);

  if (!VOICE_ID) return null;

  return (
    <div className={className}>
      <button
        type="button"
        onClick={handlePlay}
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50 disabled:opacity-50"
      >
        {status === "loading" && (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-600" />
        )}
        {status === "playing" && (
          <span className="text-neutral-500">Playing…</span>
        )}
        {status !== "loading" && status !== "playing" && (
          <span aria-hidden>▶</span>
        )}
        {status === "loading"
          ? "Loading…"
          : status === "playing"
            ? "Playing introduction"
            : "Play voice introduction"}
      </button>
      {status === "error" && errorMessage && (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
