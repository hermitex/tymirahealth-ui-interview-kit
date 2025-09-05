// src/app/page.tsx
"use client";

import { ProviderScheduleCreate } from "@/shared/types";
import { useState } from "react";
import ProviderSchedulesTable from "./elements/ProviderSchedulesTable";

export default function ProviderSchedulesModule() {
  const [rows] = useState<ProviderScheduleCreate[]>([
    {
      provider_id: "1234",
      organization_id: "org-001",
      timezone: "Africa/Nairobi",
      slot_granularity_minutes: 15,
      default_duration_minutes: 30,
      buffer_before_minutes: 5,
      buffer_after_minutes: 5,
      max_daily_appointments: 10,
      max_book_ahead_days: 30,
      is_active: true,
    },
  ]);

  const handleEdit = (row: ProviderScheduleCreate) => {
    // Navigate or open drawer to weekly rules editor for row.provider_id
  };

  const handleGenerateSlots = (row: ProviderScheduleCreate) => {
    // Open modal prefilled with provider_id/organization_id and date range form
  };

  const handleDelete = (row: ProviderScheduleCreate) => {
    // Delete row
  };

  return (
    <main className="mx-auto max-w-7xl p-6 space-y-6">
      <div>
        <h1 className="text-h2">Provider Schedules</h1>
        <p className="text-p2 text-gray-600">
          Manage weekly rules and generate slots.
        </p>
      </div>

      <div className="overflow-x-auto">
        <ProviderSchedulesTable
          data={rows}
          isLoading={false}
          error={null}
          onEdit={handleEdit}
          onGenerateSlots={handleGenerateSlots}
          onDelete={handleDelete}
        />
      </div>
    </main>
  );
}
