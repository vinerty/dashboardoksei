import { AttendanceTable } from "@/widgets/attendanceTable";
import { Card } from "@/shared/ui/card";
import { Separator } from "@/shared/ui/separator";

const MOCK_ATTENDANCE = [
  { total: 18, max: 20 },
  { total: 15, max: 20 },
  { total: 10, max: 20 },
  { total: 9, max: 10 },
  { total: 11, max: 12 },
];

export function StoryPage() {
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
          <AttendanceTable
            attendance={MOCK_ATTENDANCE}
            header="Общая статистика пропусков"
          />
      </div>
    </div>

  );
}

<Separator></Separator>