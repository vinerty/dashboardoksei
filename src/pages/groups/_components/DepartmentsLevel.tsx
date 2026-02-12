import { Card } from "@/shared/ui/card";
import { Loader } from "@/shared/ui/loader";
import { EmptyState } from "@/shared/ui/emptyState";
import { ErrorState } from "@/shared/ui/errorState";
import { Badge } from "@/shared/ui/badge";
import { ChevronRight } from "lucide-react";
import { useFetch } from "@/shared/hooks/useFetch";
import { fetchDrillDepartments } from "@/shared/api";
import type { DeptDrillItem } from "@/shared/api";
import { twMerge } from "tailwind-merge";
import { getAttendanceBadge, getRowBgClass } from "../_lib/drilldownUtils";

interface DepartmentsLevelProps {
  onSelectDepartment: (dept: DeptDrillItem) => void;
}

/** Уровень 1 drill-down — таблица отделений */
export function DepartmentsLevel({ onSelectDepartment }: DepartmentsLevelProps) {
  const {
    data: departments,
    isLoading,
    error,
    refetch,
  } = useFetch(fetchDrillDepartments, []);

  if (isLoading) return <Loader text="Загрузка отделений..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!departments?.length)
    return <EmptyState title="Нет отделений" description="Данные об отделениях не найдены" />;

  return (
    <div className="animate-fade-in">
      <Card header="Отделения">
        <div className="overflow-x-auto rounded-md border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50 text-left">
                <th className="px-4 py-3 font-medium">Отделение</th>
                <th className="hidden px-4 py-3 font-medium text-center sm:table-cell">Всего</th>
                <th className="hidden px-4 py-3 font-medium text-center sm:table-cell">Отсутствует</th>
                <th className="px-4 py-3 font-medium text-center">Посещаемость</th>
                <th className="w-10" />
              </tr>
            </thead>
            <tbody>
              {departments.map((dept) => {
                const badge = getAttendanceBadge(dept.total, dept.absent);
                return (
                  <tr
                    key={dept.department}
                    onClick={() => onSelectDepartment(dept)}
                    className={twMerge(
                      "cursor-pointer border-b transition-colors",
                      getRowBgClass(dept.total, dept.absent)
                    )}
                  >
                    <td className="px-4 py-3 font-medium">{dept.department}</td>
                    <td className="hidden px-4 py-3 text-center sm:table-cell">{dept.total}</td>
                    <td className="hidden px-4 py-3 text-center sm:table-cell">{dept.absent}</td>
                    <td className="px-4 py-3 text-center">
                      <Badge variant={badge.variant}>{badge.text}</Badge>
                    </td>
                    <td className="px-4 py-3 text-gray-400">
                      <ChevronRight className="h-4 w-4" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
