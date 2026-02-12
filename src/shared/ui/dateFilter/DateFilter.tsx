import { twMerge } from "tailwind-merge";
import { Calendar } from "lucide-react";

interface DateFilterProps {
  className?: string;
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
}

/**
 * Фильтр по диапазону дат — два input[type=date].
 * При изменении даты вызывает колбэки для перезапроса данных.
 */
export const DateFilter = ({
  className,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
}: DateFilterProps) => (
  <div
    className={twMerge(
      "flex items-center gap-3 rounded-lg border bg-white px-4 py-2.5",
      className
    )}
  >
    <Calendar className="h-4 w-4 text-gray-400" />
    <label className="flex items-center gap-2 text-sm text-gray-600">
      С
      <input
        type="date"
        value={dateFrom}
        onChange={(e) => onDateFromChange(e.target.value)}
        className="rounded-md border px-2 py-1 text-sm text-gray-800 outline-none focus:border-gray-400"
      />
    </label>
    <label className="flex items-center gap-2 text-sm text-gray-600">
      По
      <input
        type="date"
        value={dateTo}
        onChange={(e) => onDateToChange(e.target.value)}
        className="rounded-md border px-2 py-1 text-sm text-gray-800 outline-none focus:border-gray-400"
      />
    </label>
  </div>
);
