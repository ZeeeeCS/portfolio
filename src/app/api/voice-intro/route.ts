import { NextRequest, NextResponse } from "next/server";

/**
 * Server-side route for ElevenLabs text-to-speech.
 * Keeps ELEVENLABS_API_KEY out of the client.
 * Expects POST body: { voiceId: string }. Optional: { text?: string }.
 */
const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const DEFAULT_INTRO_TEXT =
  "Hi, I'm a Data Scientist and AI Engineer. I turn data into decisions and models into impact. Feel free to ask my AI assistant anything about my work.";

export async function POST(request: NextRequest) {
  if (!ELEVENLABS_API_KEY) {
    return NextResponse.json(
      { error: "Voice introduction is not configured." },
      { status: 503 }
    );
  }

  let body: { voiceId?: string; text?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const voiceId = body.voiceId ?? process.env.NEXT_PUBLIC_ELEVENLABS_VOICE_ID;
  const text = body.text ?? DEFAULT_INTRO_TEXT;

  if (!voiceId) {
    return NextResponse.json(
      { error: "Missing voice ID." },
      { status: 400 }
    );
  }

  const url = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Accept: "audio/mpeg",
      "Content-Type": "application/json",
      "xi-api-key": ELEVENLABS_API_KEY,
    },
    body: JSON.stringify({
      text,
      model_id: "eleven_monolingual_v1",
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    return NextResponse.json(
      { error: errText || `ElevenLabs API error: ${res.status}` },
      { status: res.status }
    );
  }

  const audioBuffer = await res.arrayBuffer();
  return new NextResponse(audioBuffer, {
    headers: {
      "Content-Type": "audio/mpeg",
    },
  });
}
