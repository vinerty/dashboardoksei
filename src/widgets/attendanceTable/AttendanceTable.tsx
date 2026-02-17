import { Card } from "@/shared/ui/card";
import type { TableData } from "@/shared/ui/table";
import Table from "@/shared/ui/table/Table";
import type { AttendanceTableProps } from "./types";
<<<<<<< HEAD
import { twMerge } from "tailwind-merge";

export const AttendanceTable = ({
  attendance,
  colorSettings = { green: 95, yellow: 90 },
  header,
}: AttendanceTableProps) => {
  const tableData: TableData = {
=======

function getAttendanceRowColor(
  present: number,
  max: number,
  thresholds: { green: number; yellow: number }
): string {
  if (max === 0 || isNaN(present)) return "bg-gray-300";
  const percent = Math.round((present / max) * 100);
  if (percent >= thresholds.green) return "bg-green-300";
  if (percent >= thresholds.yellow) return "bg-yellow-300";
  return "bg-red-300";
}

export const AttendanceTable = ({
  attendance,
  colorSettings = { green: 80, yellow: 60 },
  header,
}: AttendanceTableProps) => {
  const tableData: TableData = {
    className: "text-base",
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
    header: {
      rows: [
        {
          cells: [
            {
<<<<<<< HEAD
              className: "p-1 2-0",
=======
              className: "p-1 w-0",
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
              type: "th",
              text: "Пара",
            },
            { type: "th", text: "Посещаемость" },
          ],
        },
      ],
    },
    body: {
      rows: attendance.map((el, i) => {
<<<<<<< HEAD
        return {
          cells: [
            {
              className: "p-1 w-0 border-b-0",
=======
        const rowBg = getAttendanceRowColor(el.total, el.max, colorSettings);
        return {
          className: rowBg,
          cells: [
            {
              className: `${rowBg} p-1 w-0 border-b-0`.trim(),
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
              type: "td",
              text: String(i + 1),
            },
            {
              type: "td",
              text: !isNaN(el.total) ? `${el.total} из ${el.max}` : "---",
<<<<<<< HEAD
              className: twMerge(
                isNaN(el.total)
                  ? "bg-gray-300"
                  : Math.round((el.total / el.max) * 100) < colorSettings.green
                    ? "bg-red-300"
                    : Math.round((el.total / el.max) * 100) <
                        colorSettings.yellow
                      ? "bg-yellow-300"
                      : "bg-green-300",
                "border-b-0"
              ),
=======
              className: `${rowBg} border-b-0`.trim(),
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
            },
          ],
        };
      }),
    },
  };

  return (
    <Card header={header}>
      <Table data={tableData} />
    </Card>
  );
};
