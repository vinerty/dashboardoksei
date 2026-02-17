import { Link } from "react-router-dom";
import { Card } from "@/shared/ui/card";
<<<<<<< HEAD
import { AttendanceTable } from "@/widgets/attendanceTable";

const ITEMS = [
  {
    max: 234,
    total: 218,
  },
  {
    max: 289,
    total: 271,
  },
  {
    max: 234,
    total: 224,
  },
  {
    max: 201,
    total: 192,
  },
  {
    max: NaN,
    total: NaN,
  },
  {
    max: NaN,
    total: NaN,
  },
];

export function HomePage() {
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
        <Link to="/departments">
          <AttendanceTable
            attendance={ITEMS}
            header="Общая статистика пропусков"
          />
        </Link>
=======
import { Loader } from "@/shared/ui/loader";
import { ErrorState } from "@/shared/ui/errorState";
import { AttendanceTable } from "@/widgets/attendanceTable";
import { useFetch } from "@/shared/hooks/useFetch";
import { fetchDashboardStats, fetchAttendanceSummary } from "@/shared/api";
import { useMemo } from "react";
import { pluralizeRu } from "@/shared/utils/pluralizeRu";
import { drillToAttendanceRows } from "@/pages/groups/_lib/drilldownUtils";
import type { AttendanceData } from "@/widgets/attendanceTable/types";

const POLLING_INTERVAL = 30_000;

const PERSONS = { one: "человек", few: "человека", many: "человек" };

export function HomePage() {
  const {
    data: stats,
    isLoading: statsLoading,
    error: statsError,
    refetch: refetchStats,
  } = useFetch(fetchDashboardStats, [], { pollingInterval: POLLING_INTERVAL });

  const {
    data: summary,
    isLoading: summaryLoading,
    error: summaryError,
    refetch: refetchSummary,
  } = useFetch(fetchAttendanceSummary, [], { pollingInterval: POLLING_INTERVAL });

  const attendance = useMemo<AttendanceData[]>(
    () =>
      summary
        ? drillToAttendanceRows(summary.total_students, summary.absent)
        : [],
    [summary]
  );

  const isFirstLoad = (statsLoading && !stats) || (summaryLoading && !summary);
  const error = statsError || summaryError;

  if (isFirstLoad) return <Loader />;
  if (error && !stats && !summary) {
    return (
      <ErrorState
        message={error}
        onRetry={() => {
          refetchStats();
          refetchSummary();
        }}
      />
    );
  }

  const presentCount =
    summary?.present ?? stats?.presentNow ?? 0;
  const absentCount =
    summary?.absent ?? stats?.absentNow ?? 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="grid grid-cols-1 gap-4">
          <Card
            header="Всего студентов присутствует"
            description={pluralizeRu(presentCount, PERSONS)}
            compact
          >
            {presentCount}
          </Card>
          <Card
            header="Всего студентов отсутствует"
            description={pluralizeRu(absentCount, PERSONS)}
            compact
          >
            {absentCount}
          </Card>
        </div>
        <div>
          <Link to="/departments">
            <AttendanceTable
              attendance={attendance}
              header="Общая статистика по отделениям"
            />
          </Link>
        </div>
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
      </div>
    </div>
  );
}
