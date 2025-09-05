// src/app/page.tsx
"use client";

import { ProviderScheduleCreate } from "@/shared/types";
import { useState } from "react";
import ProviderSchedulesTable from "./elements/ProviderSchedulesTable";
import CreateScheduleModal from "./elements/CreateScheduleModal";
import DeleteScheduleModal from "./elements/DeleteScheduleModal";
import GenerateSlotsModal from "./elements/GenerateSlotsModal";
import { useCreateProviderSchedule, useGenerateSlots } from "@/shared/hooks";
import { useQueryClient } from "@tanstack/react-query";

export default function ProviderSchedulesModule() {
  const [rows, setRows] = useState<ProviderScheduleCreate[]>([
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

  const [isCreateOpen, setCreateOpen] = useState(false);
  const [deleteIdx, setDeleteIdx] = useState<number | null>(null);
  const [isGenerateOpen, setGenerateOpen] = useState(false);
  const [generateInitial, setGenerateInitial] = useState<{
    provider_id?: string;
    organization_id?: string;
  }>({});

  const qc = useQueryClient();
  const providerId = "1234";

  const { mutate: createSchedule, isPending: isCreatePending } =
    useCreateProviderSchedule({
      onSuccess: (created) => {
        setRows((prev) => [created, ...prev]);
      },
    });

  const { mutate: generateSlots, isPending: isGenerating } = useGenerateSlots();

  const handleEdit = (row: ProviderScheduleCreate) => {};

  const handleGenerateSlots = (row: ProviderScheduleCreate) => {
    setGenerateInitial({
      provider_id: row.provider_id,
      organization_id: row.organization_id,
    });
    setGenerateOpen(true);
  };

  const handleCreate = (values: ProviderScheduleCreate) => {
    createSchedule(values);
  };

  const handleDelete = (row: ProviderScheduleCreate) => {
    const idx = rows.findIndex(
      (r) =>
        r.provider_id === row.provider_id &&
        r.organization_id === row.organization_id &&
        r.timezone === row.timezone
    );
    setDeleteIdx(idx >= 0 ? idx : null);
  };

  const confirmDelete = () => {
    if (deleteIdx === null) return;
    setRows((prev) => prev.filter((_, i) => i !== deleteIdx));
    setDeleteIdx(null);
  };

  return (
    <main className="mx-auto max-w-7xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-h2">Provider Schedules</h1>
          <p className="text-p2 text-gray-600">
            Manage weekly rules and generate slots.
          </p>
        </div>
        <button
          className="btn btn-primary px-4 py-2 rounded-md cursor-pointer"
          onClick={() => setCreateOpen(true)}
          disabled={isCreatePending}
        >
          Create schedule
        </button>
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

      <CreateScheduleModal
        isOpen={isCreateOpen}
        onClose={() => setCreateOpen(false)}
        onSubmit={handleCreate}
      />

      <DeleteScheduleModal
        isOpen={deleteIdx !== null}
        onClose={() => setDeleteIdx(null)}
        onConfirm={confirmDelete}
        message={
          deleteIdx !== null
            ? `Are you sure you want to delete schedule for provider ${rows[deleteIdx]?.provider_id}?`
            : "This action cannot be undone."
        }
      />

      <GenerateSlotsModal
        isOpen={isGenerateOpen}
        onClose={() => setGenerateOpen(false)}
        initial={{
          provider_id: generateInitial.provider_id,
          organization_id: generateInitial.organization_id,
        }}
        onSubmit={(payload) => {
          generateSlots(payload);
        }}
      />
    </main>
  );
}
