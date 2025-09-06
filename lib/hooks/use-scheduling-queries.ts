import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  SchedulingAPI,
  type GenerateSlotsRequest,
} from "../api/scheduling-api";
import type { ScheduleEntry } from "../stores/scheduling-store";
import { useSchedulingStore } from "../stores/scheduling-store";

export const QUERY_KEYS = {
  providerSchedules: (providerId: string) =>
    ["provider-schedules", providerId] as const,
  generatedSlots: (providerId: string, startDate: string, endDate: string) =>
    ["generated-slots", providerId, startDate, endDate] as const,
};

export function useProviderSchedules(providerId: string | null) {
  const { setScheduleEntries, setLoading, setError } = useSchedulingStore();

  const query = useQuery({
    queryKey: QUERY_KEYS.providerSchedules(providerId || ""),
    queryFn: () => SchedulingAPI.getProviderSchedules(providerId!),
    enabled: !!providerId,
  });

  React.useEffect(() => {
    if (query.data) {
      setScheduleEntries(query.data);
      setError(null);
    } else if (query.error) {
      setError(
        query.error instanceof Error
          ? query.error.message
          : "Failed to load schedules"
      );
    }
  }, [query.data, query.error]);

  React.useEffect(() => {
    if (!query.isFetching) {
      setLoading(false);
    }
  }, [query.isFetching]);

  return query;
}

export function useGenerateSlots() {
  const { setGeneratedSlots, setLoading, setError } = useSchedulingStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: GenerateSlotsRequest) =>
      SchedulingAPI.generateSlots(request),
    onMutate: () => {
      setLoading(true);
      setError(null);
    },
    onSuccess: (data, variables) => {
      setGeneratedSlots(data);
      setError(null);
      queryClient.setQueryData(
        QUERY_KEYS.generatedSlots(
          variables.provider_id,
          variables.start_date,
          variables.end_date
        ),
        data
      );
    },
    onError: (error: unknown) => {
      setError(
        error instanceof Error ? error.message : "Failed to generate slots"
      );
    },
    onSettled: () => {
      setLoading(false);
    },
  });
}

export function useUpdateProviderSchedule() {
  const { setLoading, setError } = useSchedulingStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      providerId,
      schedules,
    }: {
      providerId: string;
      schedules: ScheduleEntry[];
    }) => SchedulingAPI.updateProviderSchedule(providerId, schedules),
    onMutate: () => {
      setLoading(true);
      setError(null);
    },
    onSuccess: (_, variables) => {
      setError(null);
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.providerSchedules(variables.providerId),
      });
    },
    onError: (error: unknown) => {
      setError(
        error instanceof Error ? error.message : "Failed to update schedule"
      );
    },
    onSettled: () => {
      setLoading(false);
    },
  });
}

export function useMockGenerateSlots() {
  const { setGeneratedSlots, setLoading, setError } = useSchedulingStore();

  return useMutation({
    mutationFn: async (request: GenerateSlotsRequest) => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const mockSlots = generateMockSlots(request);
      return mockSlots;
    },
    onMutate: () => {
      setLoading(true);
      setError(null);
    },
    onSuccess: (data) => {
      setGeneratedSlots(data);
      setError(null);
    },
    onError: (error: unknown) => {
      setError(
        error instanceof Error ? error.message : "Failed to generate slots"
      );
    },
    onSettled: () => {
      setLoading(false);
    },
  });
}

function generateMockSlots(request: GenerateSlotsRequest) {
  const slots: any[] = [];
  const startDate = new Date(request.start_date);
  const endDate = new Date(request.end_date);

  for (
    let date = new Date(startDate);
    date <= endDate;
    date.setDate(date.getDate() + 1)
  ) {
    for (let hour = 9; hour < 17; hour++) {
      const slotStart = new Date(date);
      slotStart.setHours(hour, 0, 0, 0);
      const slotEnd = new Date(slotStart);
      slotEnd.setHours(hour + 1, 0, 0, 0);

      const isAvailable = Math.random() > 0.2;
      const isBooked = isAvailable && Math.random() > 0.7;

      slots.push({
        id: `slot-${date.getTime()}-${hour}`,
        providerId: request.provider_id,
        startTime: slotStart.toISOString(),
        endTime: slotEnd.toISOString(),
        isAvailable,
        isBooked,
        capacity: Math.floor(Math.random() * 3) + 1,
        bookedCount: isBooked ? 1 : 0,
      });
    }
  }

  return slots;
}
