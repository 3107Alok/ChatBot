import { createGroq } from "@ai-sdk/groq";
import { streamText } from "ai";

export const maxDuration = 30;

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  const formattedMessages = messages.map((m: any) => ({
    role: m.role,
    content: m.parts
      ?.filter((p: any) => p.type === "text")
      .map((p: any) => p.text)
      .join(" ") ?? "",
  }));

  const result = streamText({
    model: groq("llama-3.3-70b-versatile"), // Free & fast Groq model
    messages: formattedMessages,
  });

  return result.toUIMessageStreamResponse();
}
