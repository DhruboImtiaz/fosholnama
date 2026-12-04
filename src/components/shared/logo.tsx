import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("size-8 text-forest", className)}
      aria-hidden
    >
      <rect width="40" height="40" rx="10" fill="currentColor" />
      <ellipse
        cx="20"
        cy="18"
        rx="7"
        ry="11"
        fill="none"
        stroke="#E7F0E9"
        strokeWidth="1.75"
      />
      <path
        d="M20 9.5v17"
        stroke="#C5A56A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M14 28.5h12"
        stroke="#C5A56A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="29.5"
        cy="11.5"
        r="3.25"
        fill="none"
        stroke="#E7F0E9"
        strokeWidth="1.5"
      />
      <path
        d="M28.2 11.5l1 1 2-2"
        fill="none"
        stroke="#E7F0E9"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  href = "/",
  compact = false,
  inverted = false,
  className,
}: {
  href?: string;
  compact?: boolean;
  inverted?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      suppressHydrationWarning
      className={cn(
        "inline-flex items-center gap-2.5 min-w-0",
        inverted ? "text-white" : "text-text",
        className,
      )}
    >
      <BrandMark className={inverted ? "text-white" : undefined} />
      {!compact ? (
        <span className="font-bn text-xl font-semibold tracking-tight leading-none truncate">
          ফসলনামা
        </span>
      ) : null}
    </Link>
  );
}
