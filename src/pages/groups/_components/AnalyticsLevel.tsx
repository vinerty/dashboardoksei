import { useState, useMemo } from "react";
import { Card } from "@/shared/ui/card";
import { Loader } from "@/shared/ui/loader";
import { EmptyState } from "@/shared/ui/emptyState";
import { ErrorState } from "@/shared/ui/errorState";
import { PieDiagram } from "@/shared/ui/pieDiagram";
import { SearchInput } from "@/shared/ui/searchInput";
import { useFetch } from "@/shared/hooks/useFetch";
import { fetchDrillStudents } from "@/shared/api";
import type { DeptDrillItem, GroupDrillItem } from "@/shared/api";
import type { PieDiagramData } from "@/shared/ui/pieDiagram/types";

interface AnalyticsLevelProps {
  department: DeptDrillItem;
  group: GroupDrillItem;
}

/** Уровень 3 drill-down — аналитика по группе с поиском по студентам */
export function AnalyticsLevel({ department, group }: AnalyticsLevelProps) {
  const [search, setSearch] = useState("");

  const {
    data: students,
    isLoading,
    error,
    refetch,
  } = useFetch(
    () => fetchDrillStudents(department.department, group.group),
    [department.department, group.group]
  );

  // Круговая диаграмма
  const pieData = useMemo<PieDiagramData[]>(
    () => [
      { name: "Присутствует", value: group.total - group.absent, color: "#22c55e" },
      { name: "Отсутствует", value: group.absent, color: "#ef4444" },
    ],
    [group]
  );

  // Фильтрация студентов по ФИО
  const filtered = useMemo(() => {
    if (!students) return [];
    if (!search.trim()) return students;
    const q = search.toLowerCase();
    return students.filter((s) => s.student.toLowerCase().includes(q));
  }, [students, search]);

  const attendancePercent =
    group.total > 0
      ? Math.round(((group.total - group.absent) / group.total) * 100)
      : 0;

  if (isLoading) return <Loader text="Загрузка аналитики..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  return (
    <div className="space-y-6">
      {/* Карточки статистики */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 animate-fade-in">
        <Card header="Посещаемость группы" compact>
          <span className="text-3xl font-bold">{attendancePercent}%</span>
        </Card>
        <Card header="Всего в группе" description="студентов" compact>
          {group.total}
        </Card>
        <Card header="Отсутствует" description="студентов" compact>
          {group.absent}
        </Card>
      </div>

      {/* Круговая диаграмма */}
      <div className="animate-fade-in">
        <Card header={`Группа ${group.group} — распределение`}>
          <PieDiagram data={pieData} valueLabel="чел." />
        </Card>
      </div>

      {/* Таблица студентов с поиском */}
      {students && students.length > 0 && (
        <div className="animate-fade-in">
          <Card header="Студенты с пропусками">
            <div className="space-y-3">
              <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Найти студента..."
                className="max-w-xs"
              />

              <div className="overflow-hidden rounded-md border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-gray-50 text-left">
                      <th className="px-4 py-3 font-medium">Студент</th>
                      <th className="px-4 py-3 font-medium text-center">Всего пропусков</th>
                      <th className="px-4 py-3 font-medium text-center">Кол-во записей</th>
                      <th className="px-4 py-3 font-medium text-center">Последние даты</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((s) => (
                      <tr key={s.student} className="border-b transition-colors hover:bg-gray-50">
                        <td className="px-4 py-3">{s.student}</td>
                        <td className="px-4 py-3 text-center font-medium">{s.missed_total}</td>
                        <td className="px-4 py-3 text-center">{s.records}</td>
                        <td className="px-4 py-3 text-center text-xs text-gray-500">
                          {s.dates?.slice(0, 3).join(", ") || "—"}
                        </td>
                      </tr>
                    ))}
                    {filtered.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-4 py-8 text-center text-gray-400">
                          {search ? `Не найдено по запросу «${search}»` : "Нет данных"}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {search && (
                <p className="text-xs text-gray-400">
                  Показано {filtered.length} из {students.length}
                </p>
              )}
            </div>
          </Card>
        </div>
      )}

      {students && students.length === 0 && (
        <EmptyState
          title="Нет пропусков"
          description="В данной группе нет студентов с пропусками"
        />
      )}
    </div>
  );
}
