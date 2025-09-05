import { cn } from "@tymira/lib/utils";
import React from "react";

export type StatsGlobalProps = {
  label: string;
  value: string | number;
  width?: string;
};

export default function StatsGlobal({ label, value, width }: StatsGlobalProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-start justify-start bg-blue-50 rounded-md p-3 gap-2",
        width
      )}
    >
      <h2 className="text-3xl text-gray-800 font-black">{value}</h2>
      <p className="text-md text-primary-sapphire font-semibold">{label}</p>
    </div>
  );
}
