import { cn } from "@/lib/utils";

export function SectionShell({
  id,
  className,
  children,
  bleed,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  bleed?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        bleed ? undefined : "border-t border-border/80",
        className,
      )}
    >
      {bleed ? (
        children
      ) : (
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:py-28">
          {children}
        </div>
      )}
    </section>
  );
}

export function SectionEyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-xs font-medium uppercase tracking-[0.14em] text-accent",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "mt-3 text-balance text-3xl font-semibold tracking-tight text-text sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function SectionLead({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-text-secondary sm:text-lg">
      {children}
    </p>
  );
}