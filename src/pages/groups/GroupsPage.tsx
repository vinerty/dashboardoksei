<<<<<<< HEAD
import { useNavigate } from "react-router-dom";
import { Button } from "@/shared/ui/button";
import { ArrowLeft } from "lucide-react";
import { twMerge } from "tailwind-merge";
import { AttendanceTable } from "@/widgets/attendanceTable";

const groups = [
  [
    { name: "1пк2", max: 30, total: 29 }, // отсутствует 1
    { name: "1пк2", max: 30, total: 29 }, // отсутствует 1
    { name: "1пк2", max: 30, total: 28 }, // отсутствует 2
    { name: "1пк2", max: 30, total: 27 }, // отсутствует 3
    { name: "1пк2", max: 30, total: NaN },
    { name: "1пк2", max: 30, total: NaN },
  ],
  [
    { name: "2бд3", max: 28, total: 27 }, // отсутствует 1
    { name: "2бд3", max: 28, total: 27 }, // отсутствует 1
    { name: "2бд3", max: 28, total: 26 }, // отсутствует 2
    { name: "2бд3", max: 28, total: 25 }, // отсутствует 3
    { name: "2бд3", max: 28, total: NaN },
    { name: "2бд3", max: 28, total: NaN },
  ],
  [
    { name: "2р3", max: 29, total: 28 }, // отсутствует 1
    { name: "2р3", max: 29, total: 28 }, // отсутствует 1
    { name: "2р3", max: 29, total: 27 }, // отсутствует 2
    { name: "2р3", max: 29, total: 26 }, // отсутствует 3
    { name: "2р3", max: 29, total: NaN },
    { name: "2р3", max: 29, total: NaN },
  ],
  [
    { name: "1бд2", max: 28, total: 28 }, // полная явка!
    { name: "1бд2", max: 28, total: 27 }, // отсутствует 1
    { name: "1бд2", max: 28, total: 27 }, // отсутствует 1
    { name: "1бд2", max: 28, total: 26 }, // отсутствует 2
    { name: "1бд2", max: 28, total: NaN },
    { name: "1бд2", max: 28, total: NaN },
  ],
  [
    { name: "1вб2", max: 30, total: 29 }, // отсутствует 1
    { name: "1вб2", max: 30, total: 29 }, // отсутствует 1
    { name: "1вб2", max: 30, total: 28 }, // отсутствует 2
    { name: "1вб2", max: 30, total: 27 }, // отсутствует 3
    { name: "1вб2", max: 30, total: NaN },
    { name: "1вб2", max: 30, total: NaN },
  ],
  [
    { name: "1ис2", max: 28, total: 27 }, // отсутствует 1
    { name: "1ис2", max: 28, total: 27 }, // отсутствует 1
    { name: "1ис2", max: 28, total: 26 }, // отсутствует 2
    { name: "1ис2", max: 28, total: 25 }, // отсутствует 3
    { name: "1ис2", max: 28, total: NaN },
    { name: "1ис2", max: 28, total: NaN },
  ],
  [
    { name: "3бп3", max: 29, total: 28 }, // отсутствует 1
    { name: "3бп3", max: 29, total: 27 }, // отсутствует 2
    { name: "3бп3", max: 29, total: 26 }, // отсутствует 3
    { name: "3бп3", max: 29, total: 25 }, // отсутствует 4
    { name: "3бп3", max: 29, total: NaN },
    { name: "3бп3", max: 29, total: NaN },
  ],
];

export function GroupsPage() {
  const navigate = useNavigate();

  return (
    <>
      <div className="space-y-8">
        <Button
          onClick={() => navigate("/departments")}
          variant="default"
          className="h-10 px-4 py-2"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Вернуться назад
        </Button>
        <div className="grid grid-cols-2 gap-6">
          {groups.map((el) => (
            <AttendanceTable header={el[0].name} attendance={el} />
          ))}
        </div>
      </div>
      <div className="flex justify-center">
        <button
          className={twMerge(
            "mt-4 rounded-md border px-6 py-2",
            " text-sm font-medium hover:bg-gray-100 transition"
          )}
        >
          Показать ещё
        </button>
      </div>
    </>
=======
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/shared/ui/button";
import { ArrowLeft } from "lucide-react";
import type { DeptDrillItem, GroupDrillItem } from "@/shared/api";
import {
  DepartmentsLevel,
  GroupsLevel,
  AnalyticsLevel,
} from "./_components";

type DrillLevel = "departments" | "groups" | "analytics";

export function GroupsPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const routerState = location.state as {
    department?: string;
    departmentData?: DeptDrillItem;
  } | null;

  const [level, setLevel] = useState<DrillLevel>(
    routerState?.departmentData ? "groups" : "departments"
  );
  const [selectedDept, setSelectedDept] = useState<DeptDrillItem | null>(
    routerState?.departmentData ?? null
  );
  const [selectedGroup, setSelectedGroup] = useState<GroupDrillItem | null>(null);

  function handleSelectDepartment(dept: DeptDrillItem) {
    setSelectedDept(dept);
    setSelectedGroup(null);
    setLevel("groups");
  }

  function handleSelectGroup(group: GroupDrillItem) {
    setSelectedGroup(group);
    setLevel("analytics");
  }

  function handleBack() {
    if (level === "analytics") {
      setSelectedGroup(null);
      setLevel("groups");
    } else if (level === "groups") {
      setSelectedDept(null);
      setLevel("departments");
    } else {
      navigate("/");
    }
  }

  return (
    <div className="space-y-6">
      <Button onClick={handleBack} variant="default" className="h-10 px-4 py-2">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Назад
      </Button>

      {level === "departments" && (
        <DepartmentsLevel onSelectDepartment={handleSelectDepartment} />
      )}
      {level === "groups" && selectedDept && (
        <GroupsLevel department={selectedDept} onSelectGroup={handleSelectGroup} />
      )}
      {level === "analytics" && selectedDept && selectedGroup && (
        <AnalyticsLevel department={selectedDept} group={selectedGroup} />
      )}
    </div>
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
  );
}
