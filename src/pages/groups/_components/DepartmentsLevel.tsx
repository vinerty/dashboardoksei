import { Loader } from "@/shared/ui/loader";
import { EmptyState } from "@/shared/ui/emptyState";
import { ErrorState } from "@/shared/ui/errorState";
import { AttendanceTable } from "@/widgets/attendanceTable";
import { useFetch } from "@/shared/hooks/useFetch";
import { fetchDrillDepartments } from "@/shared/api";
import { drillToAttendanceRows } from "../_lib/drilldownUtils";
import type { DeptDrillItem } from "@/shared/api";

interface DepartmentsLevelProps {
  onSelectDepartment: (dept: DeptDrillItem) => void;
}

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
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in">
      {departments.map((dept) => (
        <div
          key={dept.department}
          role="button"
          tabIndex={0}
          onClick={() => onSelectDepartment(dept)}
          onKeyDown={(e) => e.key === "Enter" && onSelectDepartment(dept)}
          className="cursor-pointer"
        >
          <AttendanceTable
            header={`${dept.department}`}
            attendance={drillToAttendanceRows(dept.total, dept.absent)}
          />
        </div>
      ))}
    </div>
  );
}
