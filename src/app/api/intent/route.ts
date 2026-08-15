import { NextResponse } from "next/server";
import { mkdir, appendFile } from "fs/promises";
import path from "path";

export const runtime = "nodejs";

const INTENTS = new Set(["conversation", "propose", "readiness"]);

type IntentBody = {
  intent?: string;
  name?: string;
  email?: string;
  company?: string;
  message?: string;
  practice?: string;
  framework?: string;
  website?: string; // honeypot
};

function clean(value: unknown, max = 2000) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: IntentBody;

  try {
    body = (await request.json()) as IntentBody;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot — bots fill hidden fields; humans leave empty
  if (clean(body.website)) {
    return NextResponse.json({ ok: true });
  }

  const intent = clean(body.intent, 40);
  const name = clean(body.name, 120);
  const email = clean(body.email, 180).toLowerCase();
  const company = clean(body.company, 180);
  const message = clean(body.message, 5000);
  const practice = clean(body.practice, 80);
  const framework = clean(body.framework, 80);

  if (!INTENTS.has(intent)) {
    return NextResponse.json({ error: "Unknown request type." }, { status: 400 });
  }
  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, work email, and message are required." },
      { status: 400 }
    );
  }
  if (!isEmail(email)) {
    return NextResponse.json({ error: "Enter a valid work email." }, { status: 400 });
  }
  if (intent !== "conversation" && !company) {
    return NextResponse.json(
      { error: "Organization is required for this request." },
      { status: 400 }
    );
  }
  if (intent === "propose" && !practice) {
    return NextResponse.json(
      { error: "Select a practice area." },
      { status: 400 }
    );
  }
  if (intent === "readiness" && !framework) {
    return NextResponse.json(
      { error: "Select a primary framework." },
      { status: 400 }
    );
  }

  const payload = {
    receivedAt: new Date().toISOString(),
    intent,
    name,
    email,
    company: company || null,
    practice: practice || null,
    framework: framework || null,
    message,
    userAgent: request.headers.get("user-agent")?.slice(0, 240) ?? null,
  };

  const webhook = process.env.INTENT_WEBHOOK_URL;

  try {
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        console.error("[intent] webhook failed", res.status);
        return NextResponse.json(
          { error: "Could not deliver your request. Please try again shortly." },
          { status: 502 }
        );
      }
    } else {
      // Local / unconfigured: persist to disk so submissions are not silently lost
      const dir = path.join(process.cwd(), ".data");
      await mkdir(dir, { recursive: true });
      await appendFile(
        path.join(dir, "intents.jsonl"),
        `${JSON.stringify(payload)}\n`,
        "utf8"
      );
    }
  } catch (error) {
    console.error("[intent] store failed", error);
    return NextResponse.json(
      { error: "Could not save your request. Please try again shortly." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
