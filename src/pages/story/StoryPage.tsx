<<<<<<< HEAD
import { AttendanceTable } from "@/widgets/attendanceTable";
import { Card } from "@/shared/ui/card";
import { Separator } from "@/shared/ui/separator";

const MOCK_ATTENDANCE = [
  { total: 18, max: 20 },
  { total: 15, max: 20 },
  { total: 10, max: 20 },
  { total: 9, max: 10 },
  { total: 11, max: 12 },
];

export function StoryPage() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="grid grid-cols-1 gap-4">
        <Card
          header="Всего студентов присутствует"
          description="человек"
          compact
        >
          1202
        </Card>
        <Card
          header="Всего студентов отсутствует"
          description="человек"
          compact
        >
          342
        </Card>
      </div>
      <div>
          <AttendanceTable
            attendance={MOCK_ATTENDANCE}
            header="Общая статистика пропусков"
          />
      </div>
    </div>

  );
}

<Separator></Separator>
=======
import { useState, useMemo } from "react";
import { Card } from "@/shared/ui/card";
import { DateFilter } from "@/shared/ui/dateFilter";
import { Loader } from "@/shared/ui/loader";
import { EmptyState } from "@/shared/ui/emptyState";
import { ErrorState } from "@/shared/ui/errorState";
import { AttendanceTable } from "@/widgets/attendanceTable";
import { PieDiagram } from "@/shared/ui/pieDiagram";
import { useFetch } from "@/shared/hooks/useFetch";
import { fetchAttendanceSummary } from "@/shared/api";
import type { AttendanceSummaryResponse } from "@/shared/api";
import type { AttendanceData } from "@/widgets/attendanceTable/types";
import type { PieDiagramData } from "@/shared/ui/pieDiagram/types";

const DEFAULT_STORY_DATE = "2026-01-15";

function storyDayToAttendanceRows(summary: AttendanceSummaryResponse | null): AttendanceData[] {
  if (!summary?.total_students) return [];
  const max = summary.total_students;
  const present = summary.present;
  return [
    ...Array(4).fill(null).map(() => ({ max, total: present })),
    { max, total: Number.NaN },
    { max, total: Number.NaN },
  ];
}

function buildPieData(summary: AttendanceSummaryResponse | null): PieDiagramData[] {
  if (!summary?.by_department?.length) return [];

  const colors = ["#4f46e5", "#06b6d4", "#f59e0b", "#ef4444", "#10b981", "#8b5cf6"];

  return summary.by_department.map((dept, i) => ({
    name: dept.department,
    value: dept.absent,
    color: colors[i % colors.length],
  }));
}

export function StoryPage() {
  const [selectedDate, setSelectedDate] = useState(() => DEFAULT_STORY_DATE);

  const {
    data: summary,
    isLoading: summaryLoading,
    error: summaryError,
    refetch: refetchSummary,
  } = useFetch(
    () => fetchAttendanceSummary({ dateFrom: selectedDate, dateTo: selectedDate }),
    [selectedDate]
  );

  const attendance = useMemo<AttendanceData[]>(
    () => storyDayToAttendanceRows(summary),
    [summary]
  );

  const pieData = useMemo(() => buildPieData(summary), [summary]);

  const isLoading = summaryLoading;
  const error = summaryError;
  const isEmpty = !isLoading && !error && attendance.length === 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Историческая сводка</h2>
        <DateFilter
          date={selectedDate}
          onDateChange={setSelectedDate}
        />
      </div>

      {isLoading && <Loader />}

      {error && (
        <ErrorState
          message={error}
          onRetry={refetchSummary}
        />
      )}

      {isEmpty && <EmptyState description="Нет данных за выбранный день" />}

      {!isLoading && !error && !isEmpty && (
        <>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="grid grid-cols-1 gap-4">
              <Card
                header="Всего студентов присутствует"
                description="человек"
                compact
              >
                {summary?.present ?? "—"}
              </Card>
              <Card
                header="Всего студентов отсутствует"
                description="человек"
                compact
              >
                {summary != null
                  ? (summary.absent ?? Math.max(0, (summary.total_students ?? 0) - (summary.present ?? 0)))
                  : "—"}
              </Card>
            </div>
            <div>
              <AttendanceTable
                attendance={attendance}
                header="Статистика посещаемости по дням"
              />
            </div>
          </div>

          {pieData.length > 0 && (
            <Card header="Распределение пропусков по отделениям">
              <PieDiagram data={pieData} valueLabel="пропусков" />
            </Card>
          )}
        </>
      )}
    </div>
  );
}
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
