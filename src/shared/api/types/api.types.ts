export interface LoginResponse {
  token: string;
  role: string;
}

export interface AttendanceRecord {
  department: string;
  group: string;
  student: string;
  date: string;
  missed: number;
}

export interface DepartmentSummary {
  department: string;
  total: number;
  absent: number;
  missed_total: number;
}

export interface AttendanceSummaryResponse {
  total_students: number;
  present: number;
  absent: number;
  by_department?: DepartmentSummary[];
}

export interface DeptDrillItem {
  department: string;
  total: number;
  absent: number;
  missed_total: number;
}

export interface GroupDrillItem {
  group: string;
  total: number;
  absent: number;
  missed_total: number;
}

export interface StudentDrillItem {
  student: string;
  missed_total: number;
  records: number;
  dates?: string[];
}

export interface LessonItem {
  group: string;
  department: string;
  discipline: string;
  dateTime: string;
  planned: number;
  present: number;
  percent: number;
}

export interface LessonsDayResponse {
  date: string;
  lessons: LessonItem[];
}

export interface DashboardStatsResponse {
  totalStudents: number;
  presentNow: number;
  absentNow: number;
  attendancePercent: number;
}

export interface ThresholdsResponse {
  id: number;
  type: string;
  green_threshold: number;
  yellow_threshold: number;
}
