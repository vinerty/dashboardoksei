import { Card } from "@/shared/ui/card";
import type { TableData } from "@/shared/ui/table";
import Table from "@/shared/ui/table/Table";
import type { AttendanceTableProps } from "./types";
import { twMerge } from "tailwind-merge";

/**
 * Определяет цвет ячейки по проценту посещаемости:
 * >= green → зелёный, >= yellow → жёлтый, < yellow → красный, NaN → серый
 */
function getAttendanceCellColor(
  total: number,
  max: number,
  thresholds: { green: number; yellow: number }
): string {
  if (isNaN(total)) return "bg-gray-300";
  const percent = Math.round((total / max) * 100);
  if (percent >= thresholds.green) return "bg-green-300";
  if (percent >= thresholds.yellow) return "bg-yellow-300";
  return "bg-red-300";
}

export const AttendanceTable = ({
  attendance,
  colorSettings = { green: 95, yellow: 90 },
  header,
}: AttendanceTableProps) => {
  const tableData: TableData = {
    header: {
      rows: [
        {
          cells: [
            {
              className: "p-1 w-0",
              type: "th",
              text: "Пара",
            },
            { type: "th", text: "Посещаемость" },
          ],
        },
      ],
    },
    body: {
      rows: attendance.map((el, i) => ({
        cells: [
          {
            className: "p-1 w-0 border-b-0",
            type: "td",
            text: String(i + 1),
          },
          {
            type: "td",
            text: !isNaN(el.total) ? `${el.total} из ${el.max}` : "---",
            className: twMerge(
              getAttendanceCellColor(el.total, el.max, colorSettings),
              "border-b-0"
            ),
          },
        ],
      })),
    },
  };

  return (
    <Card header={header}>
      <Table data={tableData} />
    </Card>
  );
};
