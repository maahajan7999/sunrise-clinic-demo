import { localFaqReply } from "./knowledge.ts";

export interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}

export interface AssistantResponse {
  reply: string;
  offerBooking: boolean;
}

export async function askClinicAssistant(
  userMessage: string,
  recentHistory: ChatTurn[]
): Promise<AssistantResponse> {
  try {
    const response = await fetch("/.netlify/functions/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: userMessage,
        history: recentHistory.slice(-6),
      }),
    });

    if (!response.ok) {
      return localFaqReply(userMessage);
    }

    const data = (await response.json()) as Partial<AssistantResponse>;
    if (typeof data.reply !== "string" || !data.reply.trim()) {
      return localFaqReply(userMessage);
    }

    return {
      reply: data.reply.trim(),
      offerBooking: Boolean(data.offerBooking),
    };
  } catch {
    return localFaqReply(userMessage);
  }
}
