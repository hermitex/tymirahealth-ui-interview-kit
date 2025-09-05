"use server";

import { NewScheduleException } from "@tymira/types/provider-schedule.api";
import { API_URL } from "@tymira/utlis/env_variables.config";

export default async function AddScheduleExceptionAction(
  data: NewScheduleException
) {
  try {
    const res = await fetch(`${API_URL}/api/v1/provider-schedule-exceptions/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error("Failed to create provider schedule");
    }
  } catch (error) {
    console.error("There was a problem adding the schedule exception:", error);
    throw error;
  }
}
