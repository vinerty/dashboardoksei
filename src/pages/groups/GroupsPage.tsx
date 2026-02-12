import { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/shared/ui/button";
import { ArrowLeft, ChevronRight } from "lucide-react";
import type { DeptDrillItem, GroupDrillItem } from "@/shared/api";
import {
  DepartmentsLevel,
  GroupsLevel,
  AnalyticsLevel,
} from "./_components";

/** Уровни drill-down */
type DrillLevel = "departments" | "groups" | "analytics";

/**
 * Страница "Группы" — drill-down по отделениям → группам → аналитике.
 * Все переходы без перезагрузки страницы, через внутренний стейт.
 */
export function GroupsPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Если пришли с DepartmentsPage — может быть переданный department через router state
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

  /** Выбрать отделение → уровень групп */
  function handleSelectDepartment(dept: DeptDrillItem) {
    setSelectedDept(dept);
    setSelectedGroup(null);
    setLevel("groups");
  }

  /** Выбрать группу → уровень аналитики */
  function handleSelectGroup(group: GroupDrillItem) {
    setSelectedGroup(group);
    setLevel("analytics");
  }

  /** Навигация назад по уровням */
  function handleBack() {
    if (level === "analytics") {
      setSelectedGroup(null);
      setLevel("groups");
    } else if (level === "groups") {
      setSelectedDept(null);
      setLevel("departments");
    } else {
      navigate("/departments");
    }
  }

  // Хлебные крошки
  const breadcrumbs = useMemo(() => {
    const items: string[] = ["Отделения"];
    if (selectedDept) items.push(selectedDept.department);
    if (selectedGroup) items.push(selectedGroup.group);
    return items;
  }, [selectedDept, selectedGroup]);

  return (
    <div className="space-y-6">
      {/* Навигация назад + хлебные крошки */}
      <div className="flex items-center gap-4">
        <Button onClick={handleBack} variant="default" className="h-10 px-4 py-2">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Назад
        </Button>

        <nav className="flex items-center gap-1 text-sm text-gray-500" aria-label="Навигация">
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="h-3 w-3" />}
              <span className={i === breadcrumbs.length - 1 ? "font-medium text-gray-900" : ""}>
                {crumb}
              </span>
            </span>
          ))}
        </nav>
      </div>

      {/* Текущий уровень drill-down */}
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
  );
}
