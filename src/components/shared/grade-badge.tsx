import { Badge } from "@/components/ui/badge";
import { formatGradeShort } from "@/lib/utils";
import type { Language, QualityGrade } from "@/types";

const map: Record<QualityGrade, "success" | "default" | "warning" | "error"> = {
  A: "success",
  B: "default",
  C: "warning",
  D: "error",
};

export function GradeBadge({
  grade,
  label,
  language = "en",
}: {
  grade: QualityGrade;
  label?: string;
  language?: Language;
}) {
  return (
    <Badge variant={map[grade]}>
      {label ?? formatGradeShort(grade, language)}
    </Badge>
  );
}
