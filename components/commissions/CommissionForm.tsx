"use client";

import {
  FormEvent,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import { submitCommissionRequest } from "@/lib/api/commissions";
import {
  COMMISSION_TYPE_LABELS,
  COMMISSION_TYPE_OPTIONS,
} from "@/lib/commissions/constants";
import type { CommissionType } from "@/lib/commissions/types";

type FormState = {
  name: string;
  contact: string;
  commissionType: CommissionType;
  description: string;
  referenceLinks: string;
  deadline: string;
  budgetNote: string;
};

const initialState: FormState = {
  name: "",
  contact: "",
  commissionType: "bust",
  description: "",
  referenceLinks: "",
  deadline: "",
  budgetNote: "",
};

type CommissionFormProps = {
  disabled?: boolean;
};

/**
 * Client commission request form — posts to FastAPI when slots are open.
 */
export function CommissionForm({ disabled = false }: CommissionFormProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [isPending, startTransition] = useTransition();

  /**
   * Updates one form field while keeping the rest of the draft intact.
   */
  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  /**
   * Validates required fields and submits the request to the API.
   */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (disabled) return;

    setError(null);
    startTransition(async () => {
      try {
        await submitCommissionRequest(form);
        setDone(true);
        setForm(initialState);
      } catch {
        setError(
          "Could not send that request. Make sure the API is running, then try again.",
        );
      }
    });
  }

  if (done) {
    return (
      <div className="rounded-[1.8rem] bg-butter/50 px-6 py-8 shadow-[3px_4px_0_#e8d4f5]">
        <p className="font-display text-xl font-semibold text-ink-soft">
          Request received ✿
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Thanks! This is just the first step. You’ll get a reply about fit,
          timing, and a quote before anything is locked in.
        </p>
        <button
          type="button"
          onClick={() => setDone(false)}
          className="mt-5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-[2px_2px_0_#ff6248]"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-[1.8rem] bg-mist/70 p-5 shadow-[3px_4px_0_#e8d4f5] sm:p-6 ${
        disabled || isPending ? "opacity-80" : ""
      }`}
    >
      <fieldset disabled={disabled || isPending} className="space-y-5">
        <legend className="font-display text-xl font-semibold text-ink-soft">
          Request a commission
        </legend>
        <p className="text-sm leading-relaxed text-muted">
          Keep it simple — name, how to reach you, what you want, and any
          reference links. Submitting is a request, not a checkout.
        </p>

        <Field label="Name / handle" htmlFor="commission-name">
          <input
            id="commission-name"
            required
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            className={inputClassName}
            placeholder="Your name or nickname"
          />
        </Field>

        <Field label="Contact" htmlFor="commission-contact">
          <input
            id="commission-contact"
            required
            value={form.contact}
            onChange={(event) => updateField("contact", event.target.value)}
            className={inputClassName}
            placeholder="Email, Discord, etc."
          />
        </Field>

        <Field label="Type" htmlFor="commission-type">
          <select
            id="commission-type"
            required
            value={form.commissionType}
            onChange={(event) =>
              updateField(
                "commissionType",
                event.target.value as CommissionType,
              )
            }
            className={inputClassName}
          >
            {COMMISSION_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {COMMISSION_TYPE_LABELS[option]}
              </option>
            ))}
          </select>
        </Field>

        <Field label="What do you want drawn?" htmlFor="commission-description">
          <textarea
            id="commission-description"
            required
            rows={5}
            value={form.description}
            onChange={(event) => updateField("description", event.target.value)}
            className={`${inputClassName} resize-y`}
            placeholder="Character, mood, pose, outfit — whatever you already know."
          />
        </Field>

        <Field
          label="Reference links"
          htmlFor="commission-refs"
          hint="Paste links to character sheets, Pinterest boards, or vibe refs."
        >
          <textarea
            id="commission-refs"
            rows={3}
            value={form.referenceLinks}
            onChange={(event) =>
              updateField("referenceLinks", event.target.value)
            }
            className={`${inputClassName} resize-y`}
            placeholder="https://..."
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Deadline (optional)"
            htmlFor="commission-deadline"
            hint="Leave blank if timing is flexible."
          >
            <input
              id="commission-deadline"
              type="date"
              value={form.deadline}
              onChange={(event) => updateField("deadline", event.target.value)}
              className={inputClassName}
            />
          </Field>

          <Field label="Budget note (optional)" htmlFor="commission-budget">
            <input
              id="commission-budget"
              value={form.budgetNote}
              onChange={(event) => updateField("budgetNote", event.target.value)}
              className={inputClassName}
              placeholder="e.g. around 150 QR"
            />
          </Field>
        </div>

        {error ? <p className="text-sm font-medium text-berry">{error}</p> : null}

        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-[1.4rem] bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-[3px_4px_0_#ff6248] transition-transform hover:-rotate-1 hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Sending…" : "Send request"}
        </button>
      </fieldset>
    </form>
  );
}

const inputClassName =
  "mt-2 w-full rounded-2xl border border-lilac bg-white/80 px-4 py-2.5 text-sm text-ink-soft outline-none ring-primary/30 placeholder:text-muted/70 focus:ring-2";

type FieldProps = {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
};

/**
 * Labeled form field wrapper with optional helper text.
 */
function Field({ label, htmlFor, hint, children }: FieldProps) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="font-display text-sm font-semibold text-plum">{label}</span>
      {hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
      {children}
    </label>
  );
}
