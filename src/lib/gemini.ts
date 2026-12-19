/**
 * Small client for Google's Gemini API (no extra package needed).
 * Docs: https://ai.google.dev/api/generate-content
 */
import "server-only";

export type GeminiPart =
  | { text: string; thought?: boolean; thoughtSignature?: string }
  | { functionCall: { name: string; args?: Record<string, unknown> }; thoughtSignature?: string }
  | { functionResponse: { name: string; response: Record<string, unknown> } };

export type GeminiContent = { role: "user" | "model"; parts: GeminiPart[] };

export type GeminiFunction = {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
};

export const geminiConfigured = () => Boolean(process.env.GEMINI_API_KEY?.trim());
/**
 * Models to try, in order. We use fast "lite" models: they answer in about 2 seconds, which is
 * what a website chat needs. Google retires or overloads models from time to time, so if one is
 * gone (404), busy (429 / 5xx) or too slow (timeout), we move on to the next one.
 * "gemini-flash-lite-latest" always points to Google's current lite model.
 * To force one model, set GEMINI_MODEL in .env.local.
 */
const FALLBACK_MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-flash-lite-latest"];
const ATTEMPT_TIMEOUT_MS = 9_000;
/** The model that worked last time is tried first, so a slow model is skipped quickly. */
let lastGood: string | undefined;
const models = () =>
  [...new Set([lastGood, process.env.GEMINI_MODEL?.trim(), ...FALLBACK_MODELS].filter((m): m is string => Boolean(m)))];

export class GeminiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
  }
}

export async function generate({
  system,
  contents,
  functions,
}: {
  system: string;
  contents: GeminiContent[];
  functions?: GeminiFunction[];
}): Promise<GeminiContent> {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) throw new GeminiError("GEMINI_API_KEY is not set");

  const body: Record<string, unknown> = {
    systemInstruction: { parts: [{ text: system }] },
    contents,
    generationConfig: {
      temperature: 0.4,
      // Newer models may "think" first and that uses part of this budget, so keep it roomy.
      maxOutputTokens: 2048,
    },
  };
  if (functions?.length) body.tools = [{ functionDeclarations: functions }];

  let res: Response | null = null;
  let lastError: GeminiError = new GeminiError("No Gemini model available");
  for (const m of models()) {
    try {
      const attempt = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
        cache: "no-store",
      });
      if (attempt.ok) {
        res = attempt;
        lastGood = m;
        break;
      }
      const detail = await attempt.text().catch(() => "");
      lastError = new GeminiError(`Gemini ${attempt.status} (${m}): ${detail.slice(0, 300)}`, attempt.status);
      if (m === lastGood) lastGood = undefined;
      // Wrong key / bad request will not be fixed by another model, so stop. Everything else: try the next model.
      if ([400, 401, 403].includes(attempt.status)) throw lastError;
    } catch (e) {
      if (e instanceof GeminiError && [400, 401, 403].includes(e.status ?? 0)) throw e;
      // timeout or network problem on this model: try the next one
      lastError = new GeminiError(`Gemini (${m}) failed: ${e instanceof Error ? e.message : String(e)}`);
      if (m === lastGood) lastGood = undefined;
    }
  }
  if (!res) throw lastError;

  const data = (await res.json()) as { candidates?: { content?: GeminiContent; finishReason?: string }[] };
  const content = data.candidates?.[0]?.content;
  if (!content?.parts?.length) {
    // Usually a safety block or empty answer.
    return { role: "model", parts: [{ text: "" }] };
  }
  return { role: "model", parts: content.parts };
}

/** Visible text of a model reply (skips hidden "thought" parts). */
export const replyText = (c: GeminiContent) =>
  c.parts
    .filter((p): p is { text: string; thought?: boolean } => "text" in p && !p.thought)
    .map((p) => p.text)
    .join("")
    .trim();

export const functionCallOf = (c: GeminiContent) => {
  const p = c.parts.find((x) => "functionCall" in x) as Extract<GeminiPart, { functionCall: unknown }> | undefined;
  return p?.functionCall;
};
