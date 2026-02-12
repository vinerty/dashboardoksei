/**
 * API-сервис для работы с посещаемостью и авторизацией.
 * Все методы используют apiClient для запросов к backend.
 */

import { apiRequest } from "./apiClient";
import type {
  AttendanceRecord,
  AttendanceSummaryResponse,
  DeptDrillItem,
  GroupDrillItem,
  StudentDrillItem,
  LessonsDayResponse,
  DashboardStatsResponse,
  LoginResponse,
} from "./types";

// === Авторизация ===

/** Параметры входа */
export interface LoginCredentials {
  username: string;
  password: string;
}

/** Авторизация — POST /api/login */
export function loginRequest(credentials: LoginCredentials): Promise<LoginResponse> {
  return apiRequest<LoginResponse>("/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

/** Параметры фильтрации посещаемости */
export interface AttendanceFilters {
  department?: string;
  group?: string;
  dateFrom?: string;
  dateTo?: string;
  period?: "7d" | "30d" | "90d";
}

/** Получить записи посещаемости с фильтрами */
export function fetchAttendance(
  filters: AttendanceFilters = {}
): Promise<AttendanceRecord[]> {
  const params = new URLSearchParams();
  if (filters.department) params.set("department", filters.department);
  if (filters.group) params.set("group", filters.group);
  if (filters.dateFrom) params.set("date_from", filters.dateFrom);
  if (filters.dateTo) params.set("date_to", filters.dateTo);
  if (filters.period) params.set("period", filters.period);

  const query = params.toString();
  return apiRequest<AttendanceRecord[]>(
    `/attendance${query ? `?${query}` : ""}`
  );
}

/** Получить сводку посещаемости с опциональными фильтрами.
 *  Backend принимает те же query-параметры, что и /attendance. */
export function fetchAttendanceSummary(
  filters: AttendanceFilters = {}
): Promise<AttendanceSummaryResponse> {
  const params = new URLSearchParams();
  if (filters.department) params.set("department", filters.department);
  if (filters.group) params.set("group", filters.group);
  if (filters.dateFrom) params.set("date_from", filters.dateFrom);
  if (filters.dateTo) params.set("date_to", filters.dateTo);
  if (filters.period) params.set("period", filters.period);

  const query = params.toString();
  return apiRequest<AttendanceSummaryResponse>(
    `/attendance/summary${query ? `?${query}` : ""}`
  );
}

/** Drill-down: список отделений */
export function fetchDrillDepartments(): Promise<DeptDrillItem[]> {
  return apiRequest<DeptDrillItem[]>("/attendance/drill/departments");
}

/** Drill-down: список групп по отделению */
export function fetchDrillGroups(department: string): Promise<GroupDrillItem[]> {
  return apiRequest<GroupDrillItem[]>(
    `/attendance/drill/groups?department=${encodeURIComponent(department)}`
  );
}

/** Drill-down: список студентов по отделению и группе */
export function fetchDrillStudents(
  department: string,
  group: string
): Promise<StudentDrillItem[]> {
  return apiRequest<StudentDrillItem[]>(
    `/attendance/drill/students?department=${encodeURIComponent(department)}&group=${encodeURIComponent(group)}`
  );
}

/** Получить уроки за конкретную дату */
export function fetchLessonsDay(date: string): Promise<LessonsDayResponse> {
  return apiRequest<LessonsDayResponse>(`/lessons/day?date=${date}`);
}

/** Получить общую статистику дашборда */
export function fetchDashboardStats(): Promise<DashboardStatsResponse> {
  return apiRequest<DashboardStatsResponse>("/dashboard/stats");
}
