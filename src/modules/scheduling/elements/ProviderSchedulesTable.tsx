// src/modules/scheduling/components/ProviderSchedulesTable.tsx
"use client";

import * as React from "react";
import { useMemo } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ProviderScheduleCreate } from "@/shared/types";

type Props = {
  data: ProviderScheduleCreate[];
  isLoading?: boolean;
  error?: Error | null;
  onEdit?: (row: ProviderScheduleCreate) => void;
  onGenerateSlots?: (row: ProviderScheduleCreate) => void;
  onDelete?: (row: ProviderScheduleCreate) => void;
};

export default function ProviderSchedulesTable({
  data,
  isLoading,
  error,
  onEdit,
  onGenerateSlots,
  onDelete,
}: Props) {
  const columns = useMemo<ColumnDef<ProviderScheduleCreate>[]>(
    () => [
      { header: "Provider", accessorKey: "provider_id" },
      { header: "Organization", accessorKey: "organization_id" },
      { header: "Timezone", accessorKey: "timezone" },
      { header: "Granularity (min)", accessorKey: "slot_granularity_minutes" },
      {
        header: "Default Duration (min)",
        accessorKey: "default_duration_minutes",
      },
      { header: "Buffer Before (min)", accessorKey: "buffer_before_minutes" },
      { header: "Buffer After (min)", accessorKey: "buffer_after_minutes" },
      { header: "Max Daily Appts", accessorKey: "max_daily_appointments" },
      { header: "Max Book Ahead (days)", accessorKey: "max_book_ahead_days" },
      {
        header: "Active",
        cell: ({ row }) => (
          <span
            className={
              row.original.is_active ? "text-green-600" : "text-red-600"
            }
          >
            {row.original.is_active ? "Yes" : "No"}
          </span>
        ),
      },
      {
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex gap-2">
            <button
              className="btn btn-secondary px-3 py-1 rounded-md cursor-pointer"
              onClick={() => onEdit?.(row.original)}
            >
              Edit weekly rules
            </button>
            <button
              className="btn btn-primary px-3 py-1 rounded-md cursor-pointer"
              onClick={() => onGenerateSlots?.(row.original)}
            >
              Generate slots
            </button>
            <button
              className="btn px-3 py-1 rounded-md border border-red-500 text-red-600 hover:bg-red-50 cursor-pointer"
              onClick={() => onDelete?.(row.original)}
            >
              Delete
            </button>
          </div>
        ),
      },
    ],
    [onEdit, onGenerateSlots, onDelete]
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isLoading) {
    return <div className="p-4 text-p2">Loading schedules…</div>;
  }
  if (error) {
    return (
      <div className="p-4 text-red-600">
        Failed to load schedules: {error.message}
      </div>
    );
  }
  if (!data?.length) {
    return <div className="p-4 text-p2">No schedules found.</div>;
  }

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
      <table className="min-w-[1200px] text-left whitespace-nowrap">
        <thead className="bg-color-neutral">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-3 text-p3 font-semibold whitespace-nowrap"
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className="hover:bg-neutral-50 border-b border-[color:var(--neutral-1)]"
            >
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className="px-4 py-3 text-p3 whitespace-nowrap"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
