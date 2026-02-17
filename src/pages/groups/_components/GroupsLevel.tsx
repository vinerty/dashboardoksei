import { Loader } from "@/shared/ui/loader";
import { EmptyState } from "@/shared/ui/emptyState";
import { ErrorState } from "@/shared/ui/errorState";
import { AttendanceTable } from "@/widgets/attendanceTable";
import { useFetch } from "@/shared/hooks/useFetch";
import { fetchDrillGroups } from "@/shared/api";
import { drillToAttendanceRows } from "../_lib/drilldownUtils";
import type { DeptDrillItem, GroupDrillItem } from "@/shared/api";

interface GroupsLevelProps {
  department: DeptDrillItem;
  onSelectGroup: (group: GroupDrillItem) => void;
}

export function GroupsLevel({ department, onSelectGroup }: GroupsLevelProps) {
  const {
    data: groups,
    isLoading,
    error,
    refetch,
  } = useFetch(
    () => fetchDrillGroups(department.department),
    [department.department]
  );

  if (isLoading) return <Loader text="Загрузка групп..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!groups?.length)
    return (
      <EmptyState
        title="Нет групп"
        description="Группы в данном отделении не найдены"
      />
    );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in">
        {(groups ?? []).map((grp) => (
          <div
            key={grp.group}
            role="button"
            tabIndex={0}
            onClick={() => onSelectGroup(grp)}
            onKeyDown={(e) => e.key === "Enter" && onSelectGroup(grp)}
            className="cursor-pointer"
          >
            <AttendanceTable
              header={grp.group}
              attendance={drillToAttendanceRows(grp.total, grp.absent)}
            />
          </div>
        ))}
    </div>
  );
}
