import {
  convertToModelMessages,
  streamText,
  type UIMessage,
} from "ai";

import { model, systemPrompt } from "../../../lib/ai";

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model,
    instructions: systemPrompt,
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}