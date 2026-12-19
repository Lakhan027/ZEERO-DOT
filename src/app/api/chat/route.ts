/**
 * POST /api/chat - the AI chat assistant (Google Gemini).
 * The assistant answers questions about ZERO DOT Tech. When a visitor shares
 * name + phone, Gemini calls the `save_lead` tool and we save the lead
 * exactly like the contact form does (Supabase + emails).
 */
import { NextResponse } from "next/server";
import { z } from "zod";
import { buildSystemPrompt, chatBusinessTypeIds, chatServiceIds } from "@/lib/chatKnowledge";
import { functionCallOf, generate, geminiConfigured, replyText, type GeminiContent, type GeminiFunction } from "@/lib/gemini";
import { fieldErrors, leadSchema } from "@/lib/leadSchema";
import { createLead } from "@/lib/leads";
import { clientIp, rateLimit } from "@/lib/rateLimit";
import { site } from "@/content/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const bodySchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "model"]), text: z.string().trim().min(1).max(1000) }))
    .min(1)
    .max(30),
  leadSaved: z.boolean().default(false),
  page: z.string().max(200).optional(),
  /** Language the visitor chose on the website (Hindi or English) */
  lang: z.enum(["en", "hi", "raj", "mum"]).default("en"),
});

const saveLeadTool: GeminiFunction = {
  name: "save_lead",
  description:
    "Save the visitor's contact details so Lakhan from ZERO DOT Tech can call them back. Call only when you have their name AND mobile number.",
  parameters: {
    type: "OBJECT",
    properties: {
      name: { type: "STRING", description: "Visitor's name" },
      phone: { type: "STRING", description: "Indian mobile number, as given" },
      business_name: { type: "STRING", description: "Name of their business, if mentioned" },
      business_type: { type: "STRING", enum: chatBusinessTypeIds, description: "Type of business, if known" },
      services: { type: "ARRAY", items: { type: "STRING", enum: chatServiceIds }, description: "Services they are interested in" },
      summary: { type: "STRING", description: "One-line summary in English of what they need" },
    },
    required: ["name", "phone"],
  },
};

const friendlyFail = `Sorry, I am having trouble right now. Please WhatsApp or call us at ${site.phoneDisplay}. We reply quickly! 🙏`;

export async function POST(req: Request) {
  if (!geminiConfigured()) return NextResponse.json({ ok: false, error: "Chat is not set up." }, { status: 503 });

  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return NextResponse.json({ ok: false }, { status: 403 });

  // 20 messages per 10 minutes per visitor keeps API costs safe.
  const ip = clientIp(req.headers);
  if (!rateLimit(`chat:ip:${ip}`, 20, 10 * 60_000).allowed) {
    return NextResponse.json({
      ok: true,
      reply: `You have sent many messages. Please continue on WhatsApp: ${site.phoneDisplay} 🙂`,
      leadSaved: false,
    });
  }

  let body: z.infer<typeof bodySchema>;
  try {
    const raw = await req.text();
    if (raw.length > 40_000) return NextResponse.json({ ok: false, error: "Too long" }, { status: 413 });
    const parsed = bodySchema.safeParse(JSON.parse(raw));
    if (!parsed.success) return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
    body = parsed.data;
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }

  // Gemini needs the conversation to start with the visitor.
  const history = body.messages.slice(-20);
  while (history.length && history[0].role !== "user") history.shift();
  if (!history.length || history[history.length - 1].role !== "user") {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }
  const contents: GeminiContent[] = history.map((m) => ({ role: m.role, parts: [{ text: m.text }] }));

  let leadSaved = body.leadSaved;
  try {
    const system = buildSystemPrompt({ leadSaved, lang: body.lang });
    let answer = await generate({ system, contents, functions: leadSaved ? undefined : [saveLeadTool] });

    // The assistant may ask us to save the lead (at most twice, e.g. after a wrong number).
    for (let round = 0; round < 2; round++) {
      const call = functionCallOf(answer);
      if (!call || call.name !== "save_lead") break;

      const args = call.args ?? {};
      const result = await saveChatLead(args, body.page, history);
      if (result.ok) leadSaved = true;

      contents.push(answer, {
        role: "user",
        parts: [{ functionResponse: { name: "save_lead", response: result } }],
      });
      answer = await generate({ system: buildSystemPrompt({ leadSaved, lang: body.lang }), contents, functions: leadSaved ? undefined : [saveLeadTool] });
    }

    const reply = replyText(answer).replace(/\*\*/g, "").slice(0, 2000);
    return NextResponse.json({ ok: true, reply: reply || friendlyFail, leadSaved });
  } catch (e) {
    console.error("[chat]", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: true, reply: friendlyFail, leadSaved });
  }
}

/** Validates what Gemini extracted and saves it like a normal enquiry. */
async function saveChatLead(args: Record<string, unknown>, page: string | undefined, history: { role: string; text: string }[]) {
  const str = (v: unknown) => (typeof v === "string" ? v : undefined);
  const transcript = history
    .filter((m) => m.role === "user")
    .map((m) => `• ${m.text}`)
    .join("\n")
    .slice(-1200);

  const parsed = leadSchema.safeParse({
    name: str(args.name),
    phone: str(args.phone),
    businessName: str(args.business_name),
    businessType: chatBusinessTypeIds.includes(str(args.business_type) ?? "") ? str(args.business_type) : undefined,
    services: Array.isArray(args.services) ? args.services.filter((s): s is string => chatServiceIds.includes(s as string)) : [],
    preferredContact: "call",
    message: [str(args.summary) && `Summary: ${str(args.summary)}`, `Chat (visitor messages):\n${transcript}`].filter(Boolean).join("\n\n"),
    sourcePage: page,
    formType: "chat",
  });
  if (!parsed.success) {
    const errs = fieldErrors(parsed.error);
    return { ok: false, error: errs.phone ? "invalid_phone: ask for a valid 10-digit Indian mobile number" : `invalid: ${Object.values(errs)[0]}` };
  }

  if (!rateLimit(`lead:phone:${parsed.data.phone}`, 3, 60 * 60_000).allowed) {
    return { ok: true, note: "Already saved earlier." };
  }
  const saved = await createLead(parsed.data);
  return saved.ok ? { ok: true } : { ok: false, error: "save_failed: ask them to WhatsApp " + site.phoneDisplay };
}
