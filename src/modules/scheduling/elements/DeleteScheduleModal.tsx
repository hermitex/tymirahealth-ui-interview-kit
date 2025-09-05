"use client";

import Modal from "@/components/Modal";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
};

export default function DeleteScheduleModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Delete schedule",
  message = "This action cannot be undone.",
}: Props) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <button
            className="btn px-4 py-2 rounded-md input-border-neutral"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="btn px-4 py-2 rounded-md border border-red-500 text-white bg-red-600 hover:bg-red-700"
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            Delete
          </button>
        </>
      }
    >
      <p className="text-p3">{message}</p>
    </Modal>
  );
}
