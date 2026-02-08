"use client";

import Script from "next/script";

/**
 * Botpress chatbot widget: loaded via script when BOTPRESS_BOT_ID is set.
 * Add your bot ID in .env.local (e.g. BOTPRESS_BOT_ID=your-bot-id).
 * Botpress script will inject the chat bubble and window.
 */
const BOT_ID = process.env.NEXT_PUBLIC_BOTPRESS_BOT_ID;

export function BotpressWidget() {
  if (!BOT_ID) return null;

  return (
    <Script
      src="https://cdn.botpress.com/webchat/v2/init.js"
      strategy="lazyOnload"
      data-bot-id={BOT_ID}
      data-host-url="https://cdn.botpress.com"
    />
  );
}
