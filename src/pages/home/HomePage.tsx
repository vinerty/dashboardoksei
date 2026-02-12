import { Link } from "react-router-dom";
import { Card } from "@/shared/ui/card";
import { Loader } from "@/shared/ui/loader";
import { ErrorState } from "@/shared/ui/errorState";
import { AttendanceTable } from "@/widgets/attendanceTable";
import { useFetch } from "@/shared/hooks/useFetch";
import { fetchDashboardStats, fetchAttendanceSummary } from "@/shared/api";
import { useMemo, useState, useEffect } from "react";
import { pluralizeRu } from "@/shared/utils/pluralizeRu";
import { RefreshCw } from "lucide-react";
import type { AttendanceData } from "@/widgets/attendanceTable/types";

/** Авто-рефреш каждые 30 секунд */
const POLLING_INTERVAL = 30_000;

/** Маппинг данных сводки в формат AttendanceTable */
function summaryToAttendance(
  byDepartment: { total: number; absent: number }[]
): AttendanceData[] {
  return byDepartment.map((dept) => ({
    max: dept.total,
    total: dept.total - dept.absent,
  }));
}

const PERSONS = { one: "человек", few: "человека", many: "человек" };

/** Форматирование "обновлено N секунд/минут назад" */
function formatAgo(seconds: number): string {
  if (seconds < 5) return "только что";
  if (seconds < 60) return `${seconds} сек. назад`;
  const min = Math.floor(seconds / 60);
  return `${min} ${pluralizeRu(min, { one: "минуту", few: "минуты", many: "минут" })} назад`;
}

export function HomePage() {
  // Статистика дашборда с авто-рефрешем
  const {
    data: stats,
    isLoading: statsLoading,
    error: statsError,
    refetch: refetchStats,
  } = useFetch(fetchDashboardStats, [], { pollingInterval: POLLING_INTERVAL });

  // Сводка по отделениям с авто-рефрешем
  const {
    data: summary,
    isLoading: summaryLoading,
    error: summaryError,
    refetch: refetchSummary,
  } = useFetch(fetchAttendanceSummary, [], { pollingInterval: POLLING_INTERVAL });

  // Таймер "обновлено X назад"
  const [lastUpdated, setLastUpdated] = useState(0);
  useEffect(() => {
    // Сбрасываем при получении новых данных
    if (!statsLoading) setLastUpdated(0);
  }, [stats, statsLoading]);

  useEffect(() => {
    const tick = setInterval(() => {
      setLastUpdated((prev) => prev + 1);
    }, 1_000);
    return () => clearInterval(tick);
  }, []);

  const attendance = useMemo<AttendanceData[]>(
    () =>
      summary?.by_department ? summaryToAttendance(summary.by_department) : [],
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

  const presentCount = stats?.presentNow ?? 0;
  const absentCount = stats?.absentNow ?? 0;

  return (
    <div className="space-y-4">
      {/* Индикатор авто-обновления */}
      <div className="flex items-center gap-2 text-xs text-gray-400">
        <RefreshCw
          className={`h-3 w-3 ${statsLoading || summaryLoading ? "animate-spin" : ""}`}
        />
        <span>
          {statsLoading || summaryLoading
            ? "Обновление..."
            : `Обновлено ${formatAgo(lastUpdated)}`}
        </span>
      </div>

      {/* Основной контент */}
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
      </div>
    </div>
  );
}
