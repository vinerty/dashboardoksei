export { apiRequest } from "./apiClient";
export {
  loginRequest,
  fetchAttendance,
  fetchAttendanceSummary,
  fetchDrillDepartments,
  fetchDrillGroups,
  fetchDrillStudents,
  fetchLessonsDay,
  fetchDashboardStats,
} from "./attendanceApi";
export type {
  LoginCredentials,
  AttendanceFilters,
} from "./attendanceApi";
export * from "./types";
