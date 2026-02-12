import type { BadgeProps } from "@/shared/ui/badge/types";

type BadgeVariant = NonNullable<BadgeProps["variant"]>;

/** Определяет variant бейджа и текст по проценту посещаемости */
export function getAttendanceBadge(
  total: number,
  absent: number
): { variant: BadgeVariant; text: string } {
  if (total === 0) return { variant: "secondary", text: "—" };
  const percent = Math.round(((total - absent) / total) * 100);
  if (percent >= 95) return { variant: "default", text: `${percent}%` };
  if (percent >= 90) return { variant: "outline", text: `${percent}%` };
  return { variant: "destructive", text: `${percent}%` };
}

/** Цвет фона строки таблицы по проценту посещаемости */
export function getRowBgClass(total: number, absent: number): string {
  if (total === 0) return "";
  const percent = ((total - absent) / total) * 100;
  if (percent >= 95) return "bg-green-50 hover:bg-green-100";
  if (percent >= 90) return "bg-yellow-50 hover:bg-yellow-100";
  return "bg-red-50 hover:bg-red-100";
}
