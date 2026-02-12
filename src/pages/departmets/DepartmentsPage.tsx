import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/shared/ui/button";
import { ArrowLeft } from "lucide-react";
import { AttendanceTable } from "@/widgets/attendanceTable";

const Programming = [
  { max: 78, total: 72 }, // 92.3% - 1 пара
  { max: 78, total: 70 }, // 89.7% - 2 пара
  { max: 78, total: 68 }, // 87.2% - 3 пара
  { max: 78, total: 66 }, // 83.3% - 4 пара
  { max: 78, total: NaN }, // 79.5% - 5 пара
  { max: 78, total: NaN }, // 74.4% - 6 пара
];

const ItBpla = [
  { max: 38, total: 37 }, // 92.3% - 1 пара
  { max: 43, total: 41 }, // 89.2% - 2 пара
  { max: 56, total: 55 }, // 84.6% - 3 пара
  { max: 64, total: 52 }, // 80.0% - 4 пара
  { max: 60, total: NaN }, // 73.8% - 5 пара
  { max: 46, total: NaN }, // 69.2% - 6 пара
];

const Creative = [
  { max: 55, total: 50 }, // 84.6% - 1 пара
  { max: 50, total: 42 }, // 80.8% - 2 пара
  { max: 49, total: 46 }, // 76.9% - 3 пара
  { max: 52, total: 38 }, // 73.1% - 4 пара
  { max: 52, total: NaN }, // 67.3% - 5 пара
  { max: 52, total: NaN }, // 61.5% - 6 пара
];

const Economy = [
  { max: 42, total: 40 }, // 95.2% - 1 пара
  { max: 42, total: 39 }, // 92.9% - 2 пара
  { max: 42, total: 37 }, // 88.1% - 3 пара
  { max: 42, total: 39 }, // 83.3% - 4 пара
  { max: 42, total: NaN }, // 78.6% - 5 пара
  { max: 42, total: NaN }, // 71.4% - 6 пара
];
export function DepartmentsPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <Button
        onClick={() => navigate("/")}
        variant="default"
        className="h-10 px-4 py-2"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Вернуться назад
      </Button>
      <div className="grid grid-cols-2 gap-6">
        <Link to="/groups">
          <AttendanceTable
            header="Отделение программирования"
            attendance={Programming}
          />
        </Link>
        <Link to="/groups">
          <AttendanceTable header="Отделение ИТ и БПЛА" attendance={ItBpla} />
        </Link>
        <Link to="/groups">
          <AttendanceTable header="Отделение экономики" attendance={Economy} />
        </Link>
        <Link to="/groups">
          <AttendanceTable
            header="Отделение креативных индустрий"
            attendance={Creative}
          />
        </Link>
      </div>
    </div>
  );
}
