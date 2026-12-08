"use client";

import { useEffect, useId, useRef, useState, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/ds/cn";

type Shared = {
  label: string;
  hint?: string;
  error?: string;
  success?: string;
  /** Mostra contador quando há maxLength. */
  counter?: boolean;
};

const field =
  "peer w-full rounded-ss-xs border bg-transparent px-4 text-ss-body text-[var(--ss-fg)] placeholder:text-[var(--ss-fg-muted)] " +
  "transition-[border-color,box-shadow] duration-[var(--duration-ss-base)] outline-none " +
  "focus-visible:border-[var(--ss-focus)] focus-visible:shadow-[0_0_0_3px_color-mix(in_oklab,var(--ss-focus)_28%,transparent)] " +
  "disabled:cursor-not-allowed disabled:opacity-50";

/**
 * Input — rótulo visível, dica, erro e sucesso ligados por aria-describedby.
 * Texto a 16px evita zoom automático no iOS. multiline vira textarea.
 */
export function Input(
  props: Shared &
    (({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>) | ({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)),
) {
  const { label, hint, error, success, counter, className, multiline, ...rest } = props as Shared & {
    multiline?: boolean;
    className?: string;
  } & Record<string, unknown>;
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || !error) return;
    el.classList.remove("ss-shake");
    void el.offsetWidth; // reinicia a animação a cada novo erro
    el.classList.add("ss-shake");
  }, [error]);
  const [len, setLen] = useState(String(rest.value ?? rest.defaultValue ?? "").length);
  const maxLength = rest.maxLength as number | undefined;
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`, success && `${id}-ok`].filter(Boolean).join(" ") || undefined;
  const state = error
    ? "border-ss-error"
    : success
      ? "border-ss-green"
      : "border-[var(--ss-line)] hover:border-[color-mix(in_oklab,var(--ss-fg)_40%,transparent)]";

  const common = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: cn(field, state, multiline ? "min-h-32 resize-y py-3" : "h-12", className as string),
    onInput: (e: { currentTarget: { value: string } }) => setLen(e.currentTarget.value.length),
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-ss-small font-semibold text-[var(--ss-fg)]">
          {label}
          {rest.required ? (
            <span aria-hidden className="text-[var(--ss-highlight)]">
              {" "}*
            </span>
          ) : null}
        </label>
        {counter && maxLength ? (
          <span className="text-ss-caption tabular-nums text-[var(--ss-fg-muted)]" aria-live="polite">
            {len}/{maxLength}
          </span>
        ) : null}
      </div>
      <div ref={box} className="ss-field relative" data-error={error ? "" : undefined}>
        {multiline ? (
          <textarea {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} {...common} />
        ) : (
          <input {...(rest as InputHTMLAttributes<HTMLInputElement>)} {...common} />
        )}
        <span aria-hidden className="ss-field-line" />
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="text-ss-caption text-[var(--ss-fg-muted)]">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-err`} role="alert" className="flex items-center gap-2 text-ss-caption font-semibold text-[var(--ss-fg)]">
          <span aria-hidden className="inline-flex size-4 items-center justify-center bg-ss-error text-[10px] text-white">!</span>
          {error}
        </p>
      ) : null}
      {success ? (
        <p id={`${id}-ok`} className="flex items-center gap-2 text-ss-caption font-semibold text-[var(--ss-fg)]">
          <span aria-hidden className="inline-flex size-4 items-center justify-center bg-ss-green text-ss-navy">
            <svg viewBox="0 0 24 24" className="ss-check size-3"><path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="square" /></svg>
          </span>
          {success}
        </p>
      ) : null}
    </div>
  );
}
