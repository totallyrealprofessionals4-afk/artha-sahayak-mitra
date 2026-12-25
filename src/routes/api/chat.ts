import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, type UIMessage } from "ai";
import { CHAT_MODEL, systemPrompt } from "@/lib/ai-gateway.server";
import { createResponsesCall } from "@/lib/ai-responses.server";
import { schemeDatabaseReference } from "@/lib/scheme-db-reference.server";

type Body = { messages?: unknown; lang?: unknown; persona?: unknown };

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json().catch(() => ({}))) as Body;
        if (!Array.isArray(body.messages)) {
          return new Response("Messages are required", { status: 400 });
        }
        const lang = typeof body.lang === "string" ? body.lang : "en";

        const key = process.env["LOVABLE_API_KEY"];
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        // Keep requests small: the last 12 turns, plain text only.
        const messages = (body.messages as UIMessage[])
          .filter((m) => (m?.role === "user" || m?.role === "assistant") && Array.isArray(m.parts))
          .slice(-12)
          .map((m) => ({
            id: String(m.id ?? ""),
            role: m.role,
            parts: m.parts.flatMap((p) =>
              p.type === "text"
                ? [{ type: "text" as const, text: String(p.text).slice(0, 4000) }]
                : [],
            ),
          }))
          .filter((m) => m.parts.length > 0) as UIMessage[];
        if (messages[messages.length - 1]?.role !== "user")
          return new Response("A question is required", { status: 400 });
        const call = createResponsesCall(
          request,
          { baseURL: "https://ai.gateway.lovable.dev/v1", apiKey: key, model: CHAT_MODEL },
          await convertToModelMessages(messages),
          systemPrompt(lang, typeof body.persona === "string" ? body.persona : undefined) +
            (await schemeDatabaseReference()),
        );
        return call.response();
      },
    },
  },
});
