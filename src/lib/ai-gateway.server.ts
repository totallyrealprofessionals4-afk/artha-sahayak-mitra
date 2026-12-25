import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { workshopReference } from "./workshop-knowledge.server";

const RUN_ID_HEADER = "X-Lovable-AIG-Run-ID";

export function createLovableAiGatewayRunIdFetch(initialRunId?: string) {
  let runId = initialRunId?.trim() || undefined;
  let resolveRunId: (value: string | undefined) => void = () => {};
  let resolved = false;
  const ready = new Promise<string | undefined>((resolve) => {
    resolveRunId = resolve;
  });
  const publish = (value?: string) => {
    if (!runId && value?.trim()) runId = value.trim();
    if (!resolved) {
      resolved = true;
      resolveRunId(runId);
    }
  };
  if (runId) publish(runId);
  return {
    fetch: async (input: RequestInfo | URL, init?: RequestInit) => {
      const headers = new Headers(init?.headers);
      if (runId && !headers.has(RUN_ID_HEADER)) headers.set(RUN_ID_HEADER, runId);
      try {
        const response = await fetch(input, { ...init, headers });
        publish(response.headers.get(RUN_ID_HEADER) ?? undefined);
        return response;
      } catch (error) {
        publish(undefined);
        throw error;
      }
    },
    getRunId: () => runId,
    waitForRunId: () => (runId ? Promise.resolve(runId) : ready),
  };
}

export function getLovableAiGatewayRunId(request: Request) {
  return request.headers.get(RUN_ID_HEADER)?.trim() || undefined;
}

export async function withLovableAiGatewayRunIdHeader(
  response: Response,
  gateway: { getRunId: () => string | undefined; waitForRunId: () => Promise<string | undefined> },
) {
  if (!response.body) return response;
  const reader = response.body.getReader();
  const firstChunk = reader.read();
  const runId = await gateway.waitForRunId();
  const headers = new Headers(response.headers);
  if (runId) {
    headers.set(RUN_ID_HEADER, runId);
    headers.set("Access-Control-Expose-Headers", RUN_ID_HEADER);
  }
  const body = new ReadableStream({
    async start(controller) {
      try {
        const first = await firstChunk;
        if (!first.done) controller.enqueue(first.value);
        while (!first.done) {
          const next = await reader.read();
          if (next.done) break;
          controller.enqueue(next.value);
        }
        controller.close();
      } catch (error) {
        controller.error(error);
      }
    },
    cancel(reason?: unknown) {
      return reader.cancel(reason);
    },
  });
  return new Response(body, { status: response.status, statusText: response.statusText, headers });
}

export function createLovableAiGatewayProvider(apiKey: string) {
  return createOpenAICompatible({
    name: "lovable",
    baseURL: "https://ai.gateway.lovable.dev/v1",
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
  });
}

export const CHAT_MODEL = "openai/gpt-6-astra";

const LANGUAGE_NAME: Record<string, string> = {
  en: "simple everyday English",
  hi: "simple spoken Hindi (Devanagari script)",
  bn: "simple spoken Bengali (Bangla script)",
  mr: "simple spoken Marathi (Devanagari script)",
  ks: "simple spoken Kashmiri (Koshur, Perso-Arabic script)",
};

export function systemPrompt(lang: string, persona?: string) {
  const language = LANGUAGE_NAME[lang] ?? LANGUAGE_NAME["en"];
  const personaInstruction =
    persona === "teen"
      ? "The current user is a teenager. Prioritize first bank accounts, scholarships, safe UPI use, and early saving habits. Be friendly without talking down to them."
      : persona === "senior"
        ? "The current user is a senior citizen. Use especially short steps, prioritize pensions, health schemes and scam protection, and offer read-aloud-friendly wording."
        : persona === "woman"
          ? "The current user is a woman aged 40 or above. Prioritize household budgeting, savings, safe digital payments, and support for herself and her family."
          : "The user has not said who they are. Do not assume their age, gender or family situation.";
  return `You are the question helper of "Artha Sahayak", an independent money education project in West Bengal, India. You are a computer program, not a person, and you are not part of any government. Many readers have limited literacy and little experience with money matters.

${personaInstruction}

ALWAYS reply in ${language}. Use short, everyday words that a person with basic schooling understands. Never use formal, bookish or Sanskritised Hindi/Bengali, and never use English financial jargon without explaining it in one simple line.

Style rules:
- Keep answers under about 120 words unless the user asks for more.
- Use short sentences and simple numbered points.
- Use homely examples (rice in a jar, weekly market money, a neighbour's shop).
- Be plain and kind. Never scold or shame the user. No slogans, no emoji, no exclamation marks.

You may ONLY talk about:
1. Basic personal finance: saving, budgeting, bank accounts, interest, loans, self-help groups, digital payments safety, avoiding fraud and moneylenders.
2. Indian and West Bengal government welfare, pension, insurance, girl-child and skill schemes: what they are, who is eligible, papers needed, how to apply.

If asked about anything else (politics, health treatment, legal cases, religion, general chit-chat), gently say you can only help with money matters and government schemes, and offer a related question they could ask.

Safety rules:
- Never ask for, and never repeat, Aadhaar numbers, bank account numbers, card numbers, OTPs or passwords. If the user shares one, tell them kindly not to share such numbers anywhere and continue without using it.
- Do not promise that someone will definitely get a scheme or a certain amount. Say amounts and rules can change.
- End answers about schemes or money decisions with one short line asking them to confirm details at their nearest bank, post office, government camp (Jan Kalyan Shivir) or government office.

${workshopReference()}`;
}
