import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";

export function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  action,
}: {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-16 border border-dashed border-border rounded-xl bg-surface">
      <div className="size-12 rounded-full bg-accent-light text-forest flex items-center justify-center mb-4">
        <Icon className="size-5" aria-hidden />
      </div>
      <h3 className="text-base font-semibold text-text mb-1">{title}</h3>
      {description ? (
        <p className="text-sm text-text-secondary max-w-sm mb-4">{description}</p>
      ) : null}
      {action}
    </div>
  );
}
