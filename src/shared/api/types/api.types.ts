/** Типы ответов от backend API */

// === Авторизация ===

/** Ответ от POST /api/login */
export interface LoginResponse {
  token: string;
  role: string;
}

// === Общие типы ===

/** Плоская запись посещаемости */
export interface AttendanceRecord {
  department: string;
  group: string;
  student: string;
  date: string;
  missed: number;
}

/** Статистика по отделению (summary) */
export interface DepartmentSummary {
  department: string;
  total: number;
  absent: number;
  missed_total: number;
}

/** Общая сводка посещаемости.
 *  by_department может отсутствовать (Go: `omitempty`) при пустом массиве. */
export interface AttendanceSummaryResponse {
  total_students: number;
  present: number;
  absent: number;
  by_department?: DepartmentSummary[];
}

// === Drill-down типы ===

/** Отделение в drill-down */
export interface DeptDrillItem {
  department: string;
  total: number;
  absent: number;
  missed_total: number;
}

/** Группа в drill-down */
export interface GroupDrillItem {
  group: string;
  total: number;
  absent: number;
  missed_total: number;
}

/** Студент в drill-down.
 *  dates может отсутствовать (Go: `omitempty`) если массив пуст. */
export interface StudentDrillItem {
  student: string;
  missed_total: number;
  records: number;
  dates?: string[];
}

// === Уроки ===

/** Урок за день */
export interface LessonItem {
  group: string;
  department: string;
  discipline: string;
  dateTime: string;
  planned: number;
  present: number;
  percent: number;
}

/** Ответ API уроков за день */
export interface LessonsDayResponse {
  date: string;
  lessons: LessonItem[];
}

// === Дашборд ===

/** Общая статистика дашборда */
export interface DashboardStatsResponse {
  totalStudents: number;
  presentNow: number;
  absentNow: number;
  attendancePercent: number;
}

// === Пороги цветов ===

/** Настройки порогов */
export interface ThresholdsResponse {
  id: number;
  type: string;
  green_threshold: number;
  yellow_threshold: number;
}
