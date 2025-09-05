"use server";

import { NewProviderSchedule } from "@tymira/types/provider-schedule.api";
import { API_URL } from "@tymira/utlis/env_variables.config";

export default async function CreateProviderScheduleAction(
  data: NewProviderSchedule
) {
  try {
    const res = await fetch(`${API_URL}/api/v1/provider-schedules/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error("Failed to create provider schedule");
    }

    const result = await res.json();
    return result;
  } catch (error) {
    console.error("There was a problem creating the provider schedule:", error);
    throw error;
  }
}
