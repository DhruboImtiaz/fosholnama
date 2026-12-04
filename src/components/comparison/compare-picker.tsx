"use client";

import { mockAssessments } from "@/data/mock-assessments";
import type { Assessment } from "@/types";
import { Checkbox } from "@/components/ui/checkbox";
import { useI18n } from "@/hooks/use-i18n";
import { cn, formatGradeShort } from "@/lib/utils";

const MAX = 3;

export function ComparePicker({
  selectedIds,
  onChange,
  language,
}: {
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  language: "en" | "bn";
}) {
  const completed = mockAssessments.filter((a) => a.status === "completed");

  const toggle = (id: string) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((x) => x !== id));
      return;
    }
    if (selectedIds.length >= MAX) return;
    onChange([...selectedIds, id]);
  };

  return (
    <PickerShell count={selectedIds.length}>
      <ul className="max-h-48 overflow-y-auto divide-y divide-border rounded-lg border border-border">
        {completed.slice(0, 12).map((a) => (
          <CompareRow
            key={a.id}
            assessment={a}
            checked={selectedIds.includes(a.id)}
            disabled={
              !selectedIds.includes(a.id) && selectedIds.length >= MAX
            }
            onToggle={() => toggle(a.id)}
            language={language}
          />
        ))}
      </ul>
    </PickerShell>
  );
}

function PickerShell({
  count,
  children,
}: {
  count: number;
  children: React.ReactNode;
}) {
  const { t, n, tr } = useI18n();
  return (
    <div className="space-y-2">
      <p className="text-sm text-text-secondary">
        {tr(
          `${t.compare.selectPrompt} (${count}/${MAX})`,
          `${t.compare.selectPrompt} (${n(count)}/${n(MAX)})`,
        )}
      </p>
      {children}
    </div>
  );
}

function CompareRow({
  assessment,
  checked,
  disabled,
  onToggle,
  language,
}: {
  assessment: Assessment;
  checked: boolean;
  disabled: boolean;
  onToggle: () => void;
  language: "en" | "bn";
}) {
  const { digits, date } = useI18n();

  return (
    <li>
      <label
        className={cn(
          "flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-accent-light/60 cursor-pointer",
          disabled && "opacity-50 cursor-not-allowed pointer-events-none",
        )}
      >
        <Checkbox
          checked={checked}
          disabled={disabled}
          onCheckedChange={() => {
            if (!disabled) onToggle();
          }}
        />
        <span className="font-mono text-xs text-text-secondary">
          {digits(assessment.id)}
        </span>
        <span className={cn("flex-1 truncate", language === "bn" && "font-bn")}>
          {language === "bn" ? assessment.locationBn : assessment.location}
        </span>
        <span className="text-xs text-text-secondary tabular">
          {date(assessment.date)}
        </span>
        <span className="font-semibold text-forest">
          {formatGradeShort(assessment.metrics.grade, language)}
        </span>
      </label>
    </li>
  );
}