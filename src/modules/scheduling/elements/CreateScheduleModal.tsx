"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import { ProviderScheduleCreate } from "@/shared/types";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: ProviderScheduleCreate) => void;
  initial?: Partial<ProviderScheduleCreate>;
};

export default function CreateScheduleModal({
  isOpen,
  onClose,
  onSubmit,
  initial,
}: Props) {
  const [form, setForm] = useState<ProviderScheduleCreate>({
    provider_id: initial?.provider_id ?? "",
    organization_id: initial?.organization_id ?? "",
    timezone: initial?.timezone ?? "Africa/Nairobi",
    slot_granularity_minutes: initial?.slot_granularity_minutes ?? 15,
    default_duration_minutes: initial?.default_duration_minutes ?? 30,
    buffer_before_minutes: initial?.buffer_before_minutes ?? 5,
    buffer_after_minutes: initial?.buffer_after_minutes ?? 5,
    max_daily_appointments: initial?.max_daily_appointments ?? 10,
    max_book_ahead_days: initial?.max_book_ahead_days ?? 30,
    is_active: initial?.is_active ?? true,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : isNaN(Number(value))
          ? value
          : Number(value),
    }));
  };

  // const canSubmit =
  //   form.provider_id.trim() !== "" &&
  //   form.organization_id.trim() !== "" &&
  //   form.timezone.trim() !== "";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Provider Schedule"
      size="lg"
      footer={
        <>
          <button
            className="btn px-4 py-2 rounded-md input-border-neutral"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="btn px-4 py-2 rounded-md btn-primary text-white"
            onClick={() => {
              onSubmit(form);
              onClose();
            }}
          >
            Save
          </button>
        </>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-p3 mb-1">Provider ID</label>
          <input
            name="provider_id"
            value={form.provider_id}
            onChange={handleChange}
            className="w-full input-border-neutral rounded-md px-3 py-2"
            placeholder="1234"
          />
        </div>
        <div>
          <label className="block text-p3 mb-1">Organization ID</label>
          <input
            name="organization_id"
            value={form.organization_id}
            onChange={handleChange}
            className="w-full input-border-neutral rounded-md px-3 py-2"
            placeholder="org-001"
          />
        </div>
        <div>
          <label className="block text-p3 mb-1">Timezone</label>
          <input
            name="timezone"
            value={form.timezone}
            onChange={handleChange}
            className="w-full input-border-neutral rounded-md px-3 py-2"
            placeholder="Africa/Nairobi"
          />
        </div>
        <div>
          <label className="block text-p3 mb-1">Slot granularity (min)</label>
          <input
            type="number"
            name="slot_granularity_minutes"
            value={form.slot_granularity_minutes}
            onChange={handleChange}
            className="w-full input-border-neutral rounded-md px-3 py-2"
            min={5}
            step={5}
          />
        </div>
        <div>
          <label className="block text-p3 mb-1">Default duration (min)</label>
          <input
            type="number"
            name="default_duration_minutes"
            value={form.default_duration_minutes}
            onChange={handleChange}
            className="w-full input-border-neutral rounded-md px-3 py-2"
            min={5}
            step={5}
          />
        </div>
        <div>
          <label className="block text-p3 mb-1">Buffer before (min)</label>
          <input
            type="number"
            name="buffer_before_minutes"
            value={form.buffer_before_minutes}
            onChange={handleChange}
            className="w-full input-border-neutral rounded-md px-3 py-2"
            min={0}
            step={5}
          />
        </div>
        <div>
          <label className="block text-p3 mb-1">Buffer after (min)</label>
          <input
            type="number"
            name="buffer_after_minutes"
            value={form.buffer_after_minutes}
            onChange={handleChange}
            className="w-full input-border-neutral rounded-md px-3 py-2"
            min={0}
            step={5}
          />
        </div>
        <div>
          <label className="block text-p3 mb-1">Max daily appointments</label>
          <input
            type="number"
            name="max_daily_appointments"
            value={form.max_daily_appointments}
            onChange={handleChange}
            className="w-full input-border-neutral rounded-md px-3 py-2"
            min={1}
          />
        </div>
        <div>
          <label className="block text-p3 mb-1">Max book ahead (days)</label>
          <input
            type="number"
            name="max_book_ahead_days"
            value={form.max_book_ahead_days}
            onChange={handleChange}
            className="w-full input-border-neutral rounded-md px-3 py-2"
            min={1}
          />
        </div>
        <div className="flex items-center gap-2 mt-2">
          <input
            id="is_active"
            type="checkbox"
            name="is_active"
            checked={form.is_active}
            onChange={handleChange}
            className="h-4 w-4"
          />
          <label htmlFor="is_active" className="text-p3">
            Active
          </label>
        </div>
      </div>
    </Modal>
  );
}
