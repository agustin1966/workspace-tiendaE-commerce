"use client";

import { IconMinus, IconPlus } from "./icons";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  small = false,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  small?: boolean;
}) {
  const btn = small ? "h-8 w-8" : "h-10 w-10";
  return (
    <div
      className={`inline-flex items-center rounded-full border border-line bg-card ${
        small ? "" : ""
      }`}
      role="group"
      aria-label="Cantidad"
    >
      <button
        type="button"
        aria-label="Reducir cantidad"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={`${btn} flex items-center justify-center rounded-full text-ink transition-colors hover:text-terracotta disabled:cursor-not-allowed disabled:text-muted/40`}
      >
        <IconMinus className="h-4 w-4" />
      </button>
      <span
        className={`text-center text-sm font-semibold text-ink ${small ? "w-8" : "w-10"}`}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Aumentar cantidad"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={`${btn} flex items-center justify-center rounded-full text-ink transition-colors hover:text-terracotta disabled:cursor-not-allowed disabled:text-muted/40`}
      >
        <IconPlus className="h-4 w-4" />
      </button>
    </div>
  );
}
