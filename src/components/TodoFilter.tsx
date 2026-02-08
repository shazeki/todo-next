"use client";

import { FilterType } from "@/types/todo";

interface TodoFilterProps {
  current: FilterType;
  onChange: (filter: FilterType) => void;
  activeCount: number;
  totalCount: number;
}

const filters: { value: FilterType; label: string }[] = [
  { value: "all", label: "すべて" },
  { value: "active", label: "未完了" },
  { value: "completed", label: "完了済み" },
];

export function TodoFilter({
  current,
  onChange,
  activeCount,
  totalCount,
}: TodoFilterProps) {
  return (
    <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
      <div className="flex gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onChange(value)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              current === value
                ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-gray-100"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="text-sm text-gray-400 dark:text-gray-500">
        {activeCount} / {totalCount} 件が未完了
      </p>
    </div>
  );
}
