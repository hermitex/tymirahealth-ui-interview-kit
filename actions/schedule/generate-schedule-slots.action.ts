"use server";

import { GenerateProvideScheduleSlots } from "@tymira/types/provider-schedule.api";
import { API_URL } from "@tymira/utlis/env_variables.config";

export default async function GenerateScheduleSlotsAction(
  data: GenerateProvideScheduleSlots
) {
  try {
    const res = await fetch(`${API_URL}/api/v1/slot-generation`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error("Failed to generate schedule slots");
    }

    const result = await res.json();
    return result;
  } catch (error) {
    console.error("There was a problem generating the schedule slots:", error);
    throw error;
  }
}
