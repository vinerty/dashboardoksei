import { Card } from "@/shared/ui/card";
import type { TableData } from "@/shared/ui/table";
import Table from "@/shared/ui/table/Table";
import type { AttendanceTableProps } from "./types";
import { twMerge } from "tailwind-merge";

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
              className: "p-1 2-0",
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
        return {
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
