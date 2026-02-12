import { Link } from "react-router-dom";
import { Card } from "@/shared/ui/card";
import { AttendanceTable } from "@/widgets/attendanceTable";

const ITEMS = [
  {
    max: 234,
    total: 218,
  },
  {
    max: 289,
    total: 271,
  },
  {
    max: 234,
    total: 224,
  },
  {
    max: 201,
    total: 192,
  },
  {
    max: NaN,
    total: NaN,
  },
  {
    max: NaN,
    total: NaN,
  },
];

export function HomePage() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="grid grid-cols-1 gap-4">
        <Card
          header="Всего студентов присутствует"
          description="человек"
          compact
        >
          1202
        </Card>
        <Card
          header="Всего студентов отсутствует"
          description="человек"
          compact
        >
          342
        </Card>
      </div>
      <div>
        <Link to="/departments">
          <AttendanceTable
            attendance={ITEMS}
            header="Общая статистика пропусков"
          />
        </Link>
      </div>
    </div>
  );
}
