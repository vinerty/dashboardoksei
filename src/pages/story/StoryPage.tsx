import { useState, useMemo } from "react";
import { Card } from "@/shared/ui/card";
import { DateFilter } from "@/shared/ui/dateFilter";
import { Loader } from "@/shared/ui/loader";
import { EmptyState } from "@/shared/ui/emptyState";
import { ErrorState } from "@/shared/ui/errorState";
import { AttendanceTable } from "@/widgets/attendanceTable";
import { PieDiagram } from "@/shared/ui/pieDiagram";
import { useFetch } from "@/shared/hooks/useFetch";
import { fetchAttendance, fetchAttendanceSummary } from "@/shared/api";
import type { AttendanceRecord, AttendanceSummaryResponse } from "@/shared/api";
import type { AttendanceData } from "@/widgets/attendanceTable/types";
import type { PieDiagramData } from "@/shared/ui/pieDiagram/types";

/** Получить дату в формате YYYY-MM-DD */
function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

/** Сегодня */
function getToday(): string {
  return formatDate(new Date());
}

/** Неделю назад */
function getWeekAgo(): string {
  const d = new Date();
  d.setDate(d.getDate() - 7);
  return formatDate(d);
}

/**
 * Конвертируем записи посещаемости от API в формат AttendanceData[].
 * Группируем по дате и считаем total/max по каждому дню.
 */
function convertToAttendance(records: AttendanceRecord[]): AttendanceData[] {
  // Группируем записи по дате
  const byDate = new Map<string, { total: number; missed: number }>();

  for (const rec of records) {
    const existing = byDate.get(rec.date) ?? { total: 0, missed: 0 };
    existing.total += 1;
    existing.missed += rec.missed;
    byDate.set(rec.date, existing);
  }

  // Превращаем в массив AttendanceData (max = всего студентов, total = присутствующие)
  return Array.from(byDate.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, v]) => ({
      max: v.total,
      total: Math.max(0, v.total - v.missed),
    }));
}

/** Данные для пирога по отделениям */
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
  // Диапазон дат — по умолчанию последняя неделя
  const [dateFrom, setDateFrom] = useState(getWeekAgo);
  const [dateTo, setDateTo] = useState(getToday);

  // Запрос записей посещаемости с фильтрацией по дате
  const {
    data: records,
    isLoading: recordsLoading,
    error: recordsError,
    refetch: refetchRecords,
  } = useFetch(
    () => fetchAttendance({ dateFrom, dateTo }),
    [dateFrom, dateTo]
  );

  // Запрос общей сводки — с теми же фильтрами по дате, что и records
  const {
    data: summary,
    isLoading: summaryLoading,
    error: summaryError,
    refetch: refetchSummary,
  } = useFetch(
    () => fetchAttendanceSummary({ dateFrom, dateTo }),
    [dateFrom, dateTo]
  );

  // Конвертируем записи в формат таблицы
  const attendance = useMemo<AttendanceData[]>(
    () => (records ? convertToAttendance(records) : []),
    [records]
  );

  // Данные для круговой диаграммы
  const pieData = useMemo(() => buildPieData(summary), [summary]);

  const isLoading = recordsLoading || summaryLoading;
  const error = recordsError || summaryError;
  const isEmpty = !isLoading && !error && attendance.length === 0;

  return (
    <div className="space-y-6">
      {/* Фильтр по дате */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Историческая сводка</h2>
        <DateFilter
          dateFrom={dateFrom}
          dateTo={dateTo}
          onDateFromChange={setDateFrom}
          onDateToChange={setDateTo}
        />
      </div>

      {/* Состояние загрузки */}
      {isLoading && <Loader />}

      {/* Состояние ошибки */}
      {error && (
        <ErrorState
          message={error}
          onRetry={() => {
            refetchRecords();
            refetchSummary();
          }}
        />
      )}

      {/* Пустое состояние */}
      {isEmpty && <EmptyState description="Нет данных за выбранный период" />}

      {/* Основной контент */}
      {!isLoading && !error && !isEmpty && (
        <>
          {/* Карточки статистики + таблица */}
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
                {summary?.absent ?? "—"}
              </Card>
            </div>
            <div>
              <AttendanceTable
                attendance={attendance}
                header="Статистика посещаемости по дням"
              />
            </div>
          </div>

          {/* Круговая диаграмма по отделениям */}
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
