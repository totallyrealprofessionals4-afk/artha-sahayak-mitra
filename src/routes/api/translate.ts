import { createFileRoute } from "@tanstack/react-router";
import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";
import { createLovableAiGatewayRunIdFetch, CHAT_MODEL } from "@/lib/ai-gateway.server";

const NAMES: Record<string, string> = {
  en: "simple everyday English",
  hi: "simple spoken Hindi (Devanagari script)",
  bn: "simple spoken Bengali (Bangla script)",
};

export const Route = createFileRoute("/api/translate")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json()) as { text?: unknown; to?: unknown };
        const text = typeof body.text === "string" ? body.text.slice(0, 4000) : "";
        const to = typeof body.to === "string" && NAMES[body.to] ? body.to : "en";
        if (!text.trim()) return Response.json({ text: "" });

        const key = process.env["LOVABLE_API_KEY"];
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const runIdFetch = createLovableAiGatewayRunIdFetch();
        const gateway = createOpenAI({ baseURL: "https://ai.gateway.lovable.dev/v1", apiKey: key, headers: { "Lovable-API-Key": key, "X-Lovable-AIG-SDK": "vercel-ai-sdk" }, fetch: runIdFetch.fetch });
        const result = streamText({
          model: gateway.responses(CHAT_MODEL),
          system: `Translate the user's message into ${NAMES[to]}. Keep it simple and easy for a person with basic literacy. Keep numbers, scheme names and amounts as they are. Reply with the translation only, no extra words.`,
          prompt: text,
          abortSignal: request.signal,
          providerOptions: { openai: { forceReasoning: true, reasoningEffort: "low", reasoningSummary: "auto", store: false, include: ["reasoning.encrypted_content"] } },
        });
        const out = await result.text;
        return Response.json({ text: out });
      },
    },
  },
});