import { google } from "@ai-sdk/google";
import { generateText } from "ai";
import { NextResponse } from "next/server";

export async function GET() {
  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    return NextResponse.json(
      { error: "AI_API_KEY is missing from .env.local" },
      { status: 500 }
    );
  }

  try {
    const { text } = await generateText({
      model: google("gemini-3.5-flash-lite"),
      prompt: "Reply with exactly: Gemini is working!",
      maxOutputTokens: 30,
    });

    return NextResponse.json({ success: true, text });
  } catch (error) {
    console.error("Gemini test failed:", error);

    return NextResponse.json(
      { error: "Gemini request failed. Check the server terminal." },
      { status: 500 }
    );
  }
}