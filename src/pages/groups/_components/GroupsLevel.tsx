import { useState, useMemo } from "react";
import { Card } from "@/shared/ui/card";
import { Loader } from "@/shared/ui/loader";
import { EmptyState } from "@/shared/ui/emptyState";
import { ErrorState } from "@/shared/ui/errorState";
import { Badge } from "@/shared/ui/badge";
import { SearchInput } from "@/shared/ui/searchInput";
import { ChevronRight } from "lucide-react";
import { useFetch } from "@/shared/hooks/useFetch";
import { fetchDrillGroups } from "@/shared/api";
import type { DeptDrillItem, GroupDrillItem } from "@/shared/api";
import { twMerge } from "tailwind-merge";
import { getAttendanceBadge, getRowBgClass } from "../_lib/drilldownUtils";

interface GroupsLevelProps {
  department: DeptDrillItem;
  onSelectGroup: (group: GroupDrillItem) => void;
}

/** Уровень 2 drill-down — таблица групп с поиском */
export function GroupsLevel({ department, onSelectGroup }: GroupsLevelProps) {
  const [search, setSearch] = useState("");

  const {
    data: groups,
    isLoading,
    error,
    refetch,
  } = useFetch(
    () => fetchDrillGroups(department.department),
    [department.department]
  );

  // Фильтрация по имени группы
  const filtered = useMemo(() => {
    if (!groups) return [];
    if (!search.trim()) return groups;
    const q = search.toLowerCase();
    return groups.filter((g) => g.group.toLowerCase().includes(q));
  }, [groups, search]);

  if (isLoading) return <Loader text="Загрузка групп..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!groups?.length)
    return <EmptyState title="Нет групп" description="Группы в данном отделении не найдены" />;

  return (
    <Card header={`Группы — ${department.department}`}>
      <div className="space-y-3">
        {/* Поиск по группам */}
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Найти группу..."
          className="max-w-xs"
        />

        <div className="overflow-hidden rounded-md border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50 text-left">
                <th className="px-4 py-3 font-medium">Группа</th>
                <th className="px-4 py-3 font-medium text-center">Всего</th>
                <th className="px-4 py-3 font-medium text-center">Отсутствует</th>
                <th className="px-4 py-3 font-medium text-center">Посещаемость</th>
                <th className="w-10" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((grp) => {
                const badge = getAttendanceBadge(grp.total, grp.absent);
                return (
                  <tr
                    key={grp.group}
                    onClick={() => onSelectGroup(grp)}
                    className={twMerge(
                      "cursor-pointer border-b transition-colors animate-fade-in",
                      getRowBgClass(grp.total, grp.absent)
                    )}
                  >
                    <td className="px-4 py-3 font-medium">{grp.group}</td>
                    <td className="px-4 py-3 text-center">{grp.total}</td>
                    <td className="px-4 py-3 text-center">{grp.absent}</td>
                    <td className="px-4 py-3 text-center">
                      <Badge variant={badge.variant}>{badge.text}</Badge>
                    </td>
                    <td className="px-4 py-3 text-gray-400">
                      <ChevronRight className="h-4 w-4" />
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                    Ничего не найдено по запросу «{search}»
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Счётчик результатов */}
        {search && (
          <p className="text-xs text-gray-400">
            Показано {filtered.length} из {groups.length}
          </p>
        )}
      </div>
    </Card>
  );
}
