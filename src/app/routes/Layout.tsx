import { Button } from "@/shared/ui/button";
import { LogIn, ArrowRight } from "lucide-react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const isStoryPage = location.pathname === "/story";
  const historyButtonLabel = isStoryPage ? "Оперативный" : "Исторический";
  const historyButtonTarget = isStoryPage ? "/" : "/story";

  const [date, time] = new Date()
    .toLocaleString("ru-RU", {
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit",
    })
    .split(" в ");

  return (
    <div className="flex h-screen bg-white">
      <main className="flex flex-col flex-1 overflow-y-auto">
        <div className="border-b px-8 py-6 flex items-center justify-between">
          <h1 className="flex gap-4.5 items-end text-3xl font-semibold tracking-tight">
            Мониторинг посещаемости
            <small className="text-gray-500 text-lg flex items-end gap-2.5">
              {date} <span>{time}</span>
            </small>
          </h1>

          <Button
            onClick={() => navigate(historyButtonTarget)}
            className="bg-black hover:bg-gray-800 text-white h-8 rounded-full px-4 flex items-center gap-2"
          >
            {historyButtonLabel}
            <ArrowRight className="h-3 w-3" />
          </Button>
        </div>

        <div className="p-4 pt-5">
          <Outlet />
        </div>

        <div className="mt-auto grid grid-cols-3 items-center border-t px-8 py-6 text-center text-sm text-muted-foreground">
          <Button
            onClick={() => navigate("/logout")}
            className="w-23 bg-black hover:bg-gray-800 text-white h-8"
          >
            <LogIn className="mr-2 h-4 w-4" />
            Выйти
          </Button>
          ГАПОУ ОКЭИ • {new Date().getFullYear()}
        </div>
      </main>
    </div>
  );
}
