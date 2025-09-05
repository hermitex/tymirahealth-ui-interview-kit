"use client";

import { useState } from "react";
import Modal from "@/components/Modal";

type GeneratePayload = {
  provider_id: string;
  organization_id: string;
  from_date: string;
  to_date: string;
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: GeneratePayload) => void;
  initial?: Partial<GeneratePayload>;
};

export default function GenerateSlotsModal({
  isOpen,
  onClose,
  onSubmit,
  initial,
}: Props) {
  const [form, setForm] = useState<GeneratePayload>({
    provider_id: initial?.provider_id ?? "",
    organization_id: initial?.organization_id ?? "",
    from_date: initial?.from_date ?? "",
    to_date: initial?.to_date ?? "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const canSubmit =
    form.provider_id.trim() !== "" &&
    form.organization_id.trim() !== "" &&
    /^\d{4}-\d{2}-\d{2}$/.test(form.from_date) &&
    /^\d{4}-\d{2}-\d{2}$/.test(form.to_date);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Generate Slots"
      size="md"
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
            disabled={!canSubmit}
            onClick={() => {
              if (!canSubmit) return;
              onSubmit(form);
              onClose();
            }}
          >
            Generate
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
          <label className="block text-p3 mb-1">From date</label>
          <input
            type="date"
            name="from_date"
            value={form.from_date}
            onChange={handleChange}
            className="w-full input-border-neutral rounded-md px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-p3 mb-1">To date</label>
          <input
            type="date"
            name="to_date"
            value={form.to_date}
            onChange={handleChange}
            className="w-full input-border-neutral rounded-md px-3 py-2"
          />
        </div>
      </div>
    </Modal>
  );
}
