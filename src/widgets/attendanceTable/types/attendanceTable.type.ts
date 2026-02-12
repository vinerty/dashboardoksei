import type { CardProps } from "@/shared/ui/card";

export interface AttendanceData {
  max: number;
  total: number;
}

export interface ColorSettings {
  green: number;
  yellow: number;
}

export interface AttendanceTableProps extends CardProps {
  colorSettings?: ColorSettings;
  attendance: AttendanceData[];
}
