import {
  useMutation,
  useQuery,
  UseMutationOptions,
  UseQueryOptions,
} from "@tanstack/react-query";

import {
  ProviderScheduleCreate,
  SlotGenerationRequest,
  ProviderScheduleBlock,
  GeneratedSlot,
} from "@/shared/types";

import { SchedulingAPI } from "@/shared/api";

// Query: Provider weekly schedules
export const useProviderSchedules = (
  providerId: string | undefined,
  options?: Omit<
    UseQueryOptions<ProviderScheduleBlock[], Error>,
    "queryKey" | "queryFn"
  >
) => {
  return useQuery<ProviderScheduleBlock[], Error>({
    queryKey: ["provider-schedules", providerId],
    queryFn: () => SchedulingAPI.getProviderSchedules(providerId as string),
    enabled: Boolean(providerId),
    staleTime: 60_000,
    ...options,
  });
};

// Mutation: Create provider schedule
export const useCreateProviderSchedule = (
  options?: UseMutationOptions<
    ProviderScheduleCreate & { id: string }, // <- result type
    Error,
    ProviderScheduleCreate // <- variables
  >
) =>
  useMutation({
    mutationKey: ["create-provider-schedule"],
    mutationFn: (payload: ProviderScheduleCreate) =>
      SchedulingAPI.createProviderSchedule(payload),
    ...options,
  });

// Mutation: Generate slots
export const useGenerateSlots = (
  options?: UseMutationOptions<GeneratedSlot[], Error, SlotGenerationRequest>
) =>
  useMutation({
    mutationKey: ["generate-slots"],
    mutationFn: (payload: SlotGenerationRequest) =>
      SchedulingAPI.generateSlots(payload),
    ...options,
  });
