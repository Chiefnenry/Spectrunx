"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import FormSelect from "@/components/FormSelect";

const field =
  "mt-1.5 w-full border border-line bg-page px-4 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted-fg focus:border-signal-500 focus:ring-1 focus:ring-signal-500/40";

export type IntentKind = "conversation" | "propose" | "readiness";

const practiceOptions = [
  { value: "compliance", label: "Compliance & Authorization" },
  { value: "cyber", label: "Cybersecurity & Risk" },
  { value: "digital", label: "Software, Cloud & AI" },
  { value: "facilities", label: "Construction & Facilities" },
];

const frameworkOptions = [
  { value: "fedramp", label: "FedRAMP®" },
  { value: "cmmc", label: "CMMC" },
  { value: "disa", label: "DoD DISA PA / ILs" },
  { value: "enterprise", label: "Enterprise / ISO / PCI" },
  { value: "unsure", label: "Not sure yet" },
];

const copy: Record<
  IntentKind,
  {
    submit: string;
    successTitle: string;
    successBody: string;
    messageLabel: string;
    messageHint: string;
  }
> = {
  conversation: {
    submit: "Send message",
    successTitle: "Received — we'll follow up shortly.",
    successBody:
      "A Spectrunex lead will respond within one business day to schedule your conversation.",
    messageLabel: "What should we talk through?",
    messageHint: "Goals, frameworks, timelines, or constraints.",
  },
  propose: {
    submit: "Submit proposal brief",
    successTitle: "Proposal brief received.",
    successBody:
      "We'll review scope and respond with next steps or clarifying questions within two business days.",
    messageLabel: "Scope, constraints, and timeline",
    messageHint:
      "What needs to be delivered, location or environment, budget band if known, and due date.",
  },
  readiness: {
    submit: "Request snapshot",
    successTitle: "Snapshot request received.",
    successBody:
      "We'll confirm intake details and share a short readiness readout with prioritized gaps.",
    messageLabel: "Current state & frameworks in play",
    messageHint:
      "FedRAMP, CMMC, DISA, enterprise controls — plus any recent audits, POA&Ms, or blockers.",
  },
};

type IntentFormProps = {
  intent: IntentKind;
};

export default function IntentForm({ intent }: Readonly<IntentFormProps>) {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">(
    "idle"
  );
  const [error, setError] = useState("");
  const [formKey, setFormKey] = useState(0);
  const text = copy[intent];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    const form = event.currentTarget;
    const data = new FormData(form);

    if (intent === "propose" && !String(data.get("practice") || "").trim()) {
      setError("Select a practice area.");
      setStatus("error");
      return;
    }
    if (intent === "readiness" && !String(data.get("framework") || "").trim()) {
      setError("Select a primary framework.");
      setStatus("error");
      return;
    }

    try {
      const res = await fetch("/api/intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent,
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          message: data.get("message"),
          practice: data.get("practice"),
          framework: data.get("framework"),
          website: data.get("website"),
        }),
      });

      const json = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setError(json.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("sent");
      setFormKey((k) => k + 1);
    } catch {
      setError("Network error. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-line bg-surface p-6 sm:p-8">
        <h3 className="font-display text-xl font-bold text-foreground">
          {text.successTitle}
        </h3>
        <p className="mt-2 text-sm text-muted-fg">{text.successBody}</p>
        <Link
          href="/"
          className="mt-6 inline-flex text-sm font-semibold text-signal-600 underline decoration-signal-500/40 underline-offset-8 transition hover:text-signal-500"
        >
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <form
      key={formKey}
      onSubmit={handleSubmit}
      className="relative border border-line bg-surface p-6 sm:p-8"
      noValidate
    >
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-px w-px opacity-0"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${intent}-name`} className="text-sm font-medium text-foreground">
            Full name
          </label>
          <input
            id={`${intent}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            className={field}
          />
        </div>
        <div>
          <label htmlFor={`${intent}-email`} className="text-sm font-medium text-foreground">
            Work email
          </label>
          <input
            id={`${intent}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            className={field}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor={`${intent}-company`} className="text-sm font-medium text-foreground">
          Organization
        </label>
        <input
          id={`${intent}-company`}
          name="company"
          type="text"
          required={intent !== "conversation"}
          className={field}
        />
      </div>

      {intent === "propose" && (
        <FormSelect
          id="practice"
          name="practice"
          label="Practice area"
          placeholder="Select a practice"
          required
          className="mt-5"
          options={practiceOptions}
        />
      )}

      {intent === "readiness" && (
        <FormSelect
          id="framework"
          name="framework"
          label="Primary framework"
          placeholder="Select a framework"
          required
          className="mt-5"
          options={frameworkOptions}
        />
      )}

      <div className="mt-5">
        <label htmlFor={`${intent}-message`} className="text-sm font-medium text-foreground">
          {text.messageLabel}
        </label>
        <textarea
          id={`${intent}-message`}
          name="message"
          rows={intent === "conversation" ? 5 : 6}
          required
          placeholder={text.messageHint}
          className={field}
        />
      </div>

      {error && (
        <p className="mt-4 text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}

      <p className="mt-4 text-xs leading-relaxed text-muted-fg">
        By submitting, you agree to our{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-signal-600">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="underline underline-offset-2 hover:text-signal-600">
          Terms of Use
        </Link>
        . Do not include classified, CUI, or credentials in this form.
      </p>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center bg-signal-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-signal-600 disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending..." : text.submit}
      </button>
    </form>
  );
}
