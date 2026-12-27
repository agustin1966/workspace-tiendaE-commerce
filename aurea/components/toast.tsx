"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { IconCheck } from "./icons";

interface ToastMessage {
  id: number;
  text: string;
  linkHref?: string;
  linkText?: string;
}

interface ToastContextValue {
  notify: (text: string, link?: { href: string; label: string }) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const counter = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback(
    (text: string, link?: { href: string; label: string }) => {
      counter.current += 1;
      setToast({ id: counter.current, text, linkHref: link?.href, linkText: link?.label });
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setToast(null), 3200);
    },
    []
  );

  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4 sm:justify-end sm:px-8"
      >
        {toast && (
          <div
            key={toast.id}
            className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border border-line bg-ink px-4 py-3 text-sm text-cream shadow-xl shadow-ink/20 animate-fade-up"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-terracotta text-white">
              <IconCheck className="h-4 w-4" />
            </span>
            <span className="flex-1">{toast.text}</span>
            {toast.linkHref && toast.linkText && (
              <Link
                href={toast.linkHref}
                className="shrink-0 font-medium underline underline-offset-4 decoration-cream/40 hover:decoration-cream"
              >
                {toast.linkText}
              </Link>
            )}
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast debe usarse dentro de ToastProvider");
  return ctx;
}
