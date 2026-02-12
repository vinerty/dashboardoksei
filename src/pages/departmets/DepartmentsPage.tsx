import { useNavigate } from "react-router-dom";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Loader } from "@/shared/ui/loader";
import { ErrorState } from "@/shared/ui/errorState";
import { EmptyState } from "@/shared/ui/emptyState";
import { ArrowLeft, ChevronRight, Users } from "lucide-react";
import { useFetch } from "@/shared/hooks/useFetch";
import { fetchDrillDepartments } from "@/shared/api";
import type { DeptDrillItem } from "@/shared/api";

/** Цвет бейджа по проценту */
function getBadgeVariant(total: number, absent: number) {
  if (total === 0) return "secondary" as const;
  const pct = Math.round(((total - absent) / total) * 100);
  if (pct >= 95) return "default" as const;
  if (pct >= 90) return "outline" as const;
  return "destructive" as const;
}

/** Цвет левого бордера карточки */
function getAccentColor(total: number, absent: number): string {
  if (total === 0) return "border-l-gray-300";
  const pct = ((total - absent) / total) * 100;
  if (pct >= 95) return "border-l-green-500";
  if (pct >= 90) return "border-l-yellow-500";
  return "border-l-red-500";
}

export function DepartmentsPage() {
  const navigate = useNavigate();

  const { data: departments, isLoading, error, refetch } = useFetch(
    fetchDrillDepartments,
    []
  );

  /** Клик по карточке отделения — переходим на drill-down */
  function handleClick(dept: DeptDrillItem) {
    navigate("/groups", {
      state: { department: dept.department, departmentData: dept },
    });
  }

  return (
    <div className="space-y-8">
      <Button
        onClick={() => navigate("/")}
        variant="default"
        className="h-10 px-4 py-2"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Вернуться назад
      </Button>

      {isLoading && <Loader text="Загрузка отделений..." />}
      {error && <ErrorState message={error} onRetry={refetch} />}
      {!isLoading && !error && !departments?.length && (
        <EmptyState title="Нет отделений" />
      )}

      {departments && departments.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {departments.map((dept) => {
            const pct =
              dept.total > 0
                ? Math.round(((dept.total - dept.absent) / dept.total) * 100)
                : 0;
            const variant = getBadgeVariant(dept.total, dept.absent);

            return (
              <div
                key={dept.department}
                onClick={() => handleClick(dept)}
                className="group cursor-pointer animate-fade-in"
              >
                <Card
                  className={`border-l-4 transition-all duration-200 group-hover:shadow-md group-hover:-translate-y-0.5 ${getAccentColor(dept.total, dept.absent)}`}
                  header={dept.department}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <Users className="h-4 w-4" />
                        <span>{dept.total} студентов</span>
                      </div>
                      <div className="text-gray-400">|</div>
                      <div className="text-gray-600">
                        Отсутствует: <span className="font-medium text-gray-900">{dept.absent}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Badge variant={variant}>{pct}%</Badge>
                      <ChevronRight className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
