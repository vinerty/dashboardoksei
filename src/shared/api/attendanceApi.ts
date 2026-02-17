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

export interface LoginCredentials {
  username: string;
  password: string;
}

export function loginRequest(credentials: LoginCredentials): Promise<LoginResponse> {
  return apiRequest<LoginResponse>("/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

export interface AttendanceFilters {
  department?: string;
  group?: string;
  dateFrom?: string;
  dateTo?: string;
  period?: "7d" | "30d" | "90d";
}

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

export function fetchDrillDepartments(): Promise<DeptDrillItem[]> {
  return apiRequest<DeptDrillItem[]>("/attendance/drill/departments");
}

export function fetchDrillGroups(department: string): Promise<GroupDrillItem[]> {
  return apiRequest<GroupDrillItem[]>(
    `/attendance/drill/groups?department=${encodeURIComponent(department)}`
  );
}

export function fetchDrillStudents(
  department: string,
  group: string
): Promise<StudentDrillItem[]> {
  return apiRequest<StudentDrillItem[]>(
    `/attendance/drill/students?department=${encodeURIComponent(department)}&group=${encodeURIComponent(group)}`
  );
}

export function fetchLessonsDay(date: string): Promise<LessonsDayResponse> {
  return apiRequest<LessonsDayResponse>(`/lessons/day?date=${date}`);
}

export function fetchDashboardStats(): Promise<DashboardStatsResponse> {
  return apiRequest<DashboardStatsResponse>("/dashboard/stats");
}
