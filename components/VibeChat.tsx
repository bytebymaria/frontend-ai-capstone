"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState } from "react";

export default function VibeChat() {
  const [input, setInput] = useState("");

  const { messages, sendMessage, status, stop } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  });

  const isLoading = status === "submitted" || status === "streaming";

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedInput = input.trim();

    if (!trimmedInput || isLoading) return;

    sendMessage({ text: trimmedInput });
    setInput("");
  }

  return (
    <section className="mx-auto mt-16 max-w-3xl rounded-3xl border border-coffee/15 bg-cream p-6 shadow-sm sm:p-8">
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-coffee">
          Your personal AI barista
        </p>

        <h2 className="mt-3 text-2xl font-semibold text-foreground">
          Let's find your perfect drink.
        </h2>

        <p className="mt-2 text-sm text-foreground/65">
          Tell me how you're feeling, what you're craving, or what kind of
          day you're having.
        </p>
      </div>

      <div className="mt-8 min-h-48 space-y-4">
        {messages.length === 0 && (
          <div className="rounded-2xl bg-white/70 p-5 text-center text-sm text-foreground/65">
            "I'm having a rainy, slow kind of day. What should I drink?"
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                message.role === "user"
                  ? "bg-coffee text-white"
                  : "bg-white text-foreground"
              }`}
            >
              {message.parts.map((part, index) =>
                part.type === "text" ? (
                  <span key={index}>{part.text}</span>
                ) : null
              )}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tell me about your vibe..."
          disabled={isLoading}
          className="min-w-0 flex-1 rounded-full border border-coffee/20 bg-white px-5 py-3 text-sm text-foreground outline-none transition focus:border-coffee"
        />

        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="rounded-full bg-coffee px-6 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Send
        </button>
      </form>

      {isLoading && (
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-foreground/60">
            Your barista is thinking...
          </p>

          <button
            type="button"
            onClick={stop}
            className="text-sm font-medium text-coffee underline"
          >
            Stop generating
          </button>
        </div>
      )}
    </section>
  );
}