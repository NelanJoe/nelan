"use client";

import { useEffect, useRef, useState } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { Check, Copy, TriangleAlert } from "lucide-react";

import { cn } from "@/lib/utils";

type CopyStatus = "idle" | "copied" | "error";

export function CopyCodeBlock({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"pre">) {
  const preRef = useRef<HTMLPreElement>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [status, setStatus] = useState<CopyStatus>("idle");

  useEffect(
    () => () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    },
    [],
  );

  const showFeedback = (nextStatus: CopyStatus) => {
    setStatus(nextStatus);
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      setStatus("idle");
      resetTimerRef.current = null;
    }, 2000);
  };

  const copyCode = async () => {
    const code = preRef.current?.querySelector("code")?.textContent;

    try {
      if (code === undefined) {
        throw new Error("Code block does not contain a code element");
      }
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API is unavailable");
      }

      await navigator.clipboard.writeText(code);
      showFeedback("copied");
    } catch (error) {
      console.error("Failed to copy code block to clipboard:", error);
      showFeedback("error");
    }
  };

  const label =
    status === "copied"
      ? "Copied!"
      : status === "error"
        ? "Copy failed"
        : "Copy code";

  return (
    <div className="relative">
      <button
        type="button"
        onClick={copyCode}
        aria-label={label}
        title={label}
        className={cn(
          "absolute top-2 right-2 z-10 inline-flex size-9 items-center justify-center rounded-md border border-white/10 bg-zinc-800/90 text-zinc-200 shadow-sm transition-colors hover:bg-zinc-700 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none",
          status === "copied" && "text-emerald-300",
          status === "error" && "text-red-300",
        )}
      >
        {status === "copied" ? (
          <Check aria-hidden="true" size={16} />
        ) : status === "error" ? (
          <TriangleAlert aria-hidden="true" size={16} />
        ) : (
          <Copy aria-hidden="true" size={16} />
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? "Code copied to clipboard."
          : status === "error"
            ? "Could not copy code."
            : ""}
      </span>
      <pre {...props} ref={preRef} className={cn(className)}>
        {children}
      </pre>
    </div>
  );
}
