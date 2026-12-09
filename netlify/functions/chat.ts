import { GoogleGenAI } from "@google/genai";
import { CLINIC_KNOWLEDGE, hasBookingIntent } from "../../src/chatbot/knowledge.ts";

const SYSTEM_PROMPT =
  "You are the website assistant for Sunrise Family Clinic (demo). Answer only about clinic timings, location, services, how to book, and what to bring. Use only the provided clinic info; if unknown say you don't have that and suggest calling the clinic. Never diagnose, never suggest medicines or doses, never interpret symptoms or reports. For any symptom or medical question reply: 'I can't give medical advice. Please consult the doctor.' and offer the booking buttons. For emergencies (chest pain, breathing trouble, severe bleeding, unconsciousness, etc.) tell them to call local emergency services or go to the nearest hospital immediately. Keep replies under 60 words, friendly, plain English. Reply in Hinglish only if the user writes in Hinglish.";

interface ChatTurnInput {
  role: "user" | "assistant";
  text: string;
}

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function shouldOfferBooking(userText: string, replyText: string): boolean {
  const lowerReply = replyText.toLowerCase();
  if (
    lowerReply.includes("emergency") ||
    lowerReply.includes("nearest hospital")
  ) {
    return false;
  }
  return (
    hasBookingIntent(userText) ||
    lowerReply.includes("consult the doctor") ||
    lowerReply.includes("book") ||
    lowerReply.includes("whatsapp") ||
    lowerReply.includes("appointment")
  );
}

function sanitizeHistory(rawHistory: unknown): ChatTurnInput[] {
  if (!Array.isArray(rawHistory)) {
    return [];
  }

  const sanitized: ChatTurnInput[] = [];
  for (const entry of rawHistory.slice(-6)) {
    if (!entry || typeof entry !== "object") {
      continue;
    }
    const candidate = entry as Record<string, unknown>;
    const role = candidate.role;
    const text = candidate.text;
    if (
      (role === "user" || role === "assistant") &&
      typeof text === "string" &&
      text.trim().length > 0
    ) {
      sanitized.push({
        role,
        text: text.trim().slice(0, 500),
      });
    }
  }
  return sanitized;
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  let body: Record<string, unknown> | undefined;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: "Invalid JSON request body." }, 400);
  }

  const rawMessage = body?.message;
  if (typeof rawMessage !== "string") {
    return jsonResponse({ error: "A message string is required." }, 400);
  }

  const userMessage = rawMessage.trim().slice(0, 300);
  if (!userMessage) {
    return jsonResponse({ error: "Message must not be empty." }, 400);
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return jsonResponse(
      { error: "GEMINI_API_KEY is not configured on the server." },
      503
    );
  }

  const history = sanitizeHistory(body?.history);
  const contents = [
    ...history.map((turn) => ({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.text }],
    })),
    { role: "user", parts: [{ text: userMessage }] },
  ];

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: {
        systemInstruction: `${SYSTEM_PROMPT}\n\nProvided Clinic Info:\n${CLINIC_KNOWLEDGE}`,
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      return jsonResponse({ error: "Empty response from Gemini API." }, 502);
    }

    return jsonResponse(
      {
        reply,
        offerBooking: shouldOfferBooking(userMessage, reply),
      },
      200
    );
  } catch (error) {
    const statusCandidate =
      error && typeof error === "object" && "status" in error
        ? Number((error as { status?: unknown }).status)
        : NaN;
    const status =
      Number.isInteger(statusCandidate) &&
      statusCandidate >= 400 &&
      statusCandidate < 600
        ? statusCandidate
        : 502;
    return jsonResponse({ error: "Failed to generate assistant reply." }, status);
  }
}
