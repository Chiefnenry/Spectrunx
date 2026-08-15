import Link from "next/link";
import { Check } from "lucide-react";

type IntentPreambleProps = {
  steps: { title: string; body: string }[];
  outcomes: string[];
  alternate?: { href: string; label: string; note: string };
};

export default function IntentPreamble({
  steps,
  outcomes,
  alternate,
}: Readonly<IntentPreambleProps>) {
  return (
    <div className="space-y-10">
      <div>
        <h2 className="font-display text-lg font-bold text-foreground">
          How this works
        </h2>
        <ol className="mt-6 space-y-5">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="font-display text-xs font-bold tracking-[0.18em] text-signal-600 dark:text-signal-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-display text-base font-bold text-foreground">
                  {step.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-fg">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="border border-line bg-page p-6">
        <h3 className="font-display text-base font-bold text-foreground">
          What you walk away with
        </h3>
        <ul className="mt-4 space-y-3">
          {outcomes.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-muted-fg">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-signal-500"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {alternate && (
        <p className="text-sm text-muted-fg">
          {alternate.note}{" "}
          <Link
            href={alternate.href}
            className="font-semibold text-signal-600 underline decoration-signal-500/30 underline-offset-4 transition hover:text-signal-500"
          >
            {alternate.label}
          </Link>
        </p>
      )}
    </div>
  );
}
