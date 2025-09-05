import {
  useMutation,
  useQuery,
  UseMutationOptions,
  UseQueryOptions,
} from "@tanstack/react-query";

import {
  ProviderScheduleCreate,
  ScheduleRuleCreate,
  ScheduleExceptionCreate,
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
    { schedule_id: string } & Record<string, unknown>,
    Error,
    ProviderScheduleCreate
  >
) =>
  useMutation({
    mutationKey: ["create-provider-schedule"],
    mutationFn: (payload: ProviderScheduleCreate) =>
      SchedulingAPI.createProviderSchedule(payload),
    ...options,
  });

// Mutation: Add weekly rule
export const useAddWeeklyRule = (
  options?: UseMutationOptions<
    { rule_id: string } & Record<string, unknown>,
    Error,
    ScheduleRuleCreate
  >
) =>
  useMutation({
    mutationKey: ["add-weekly-rule"],
    mutationFn: (payload: ScheduleRuleCreate) =>
      SchedulingAPI.addWeeklyRule(payload),
    ...options,
  });

// Mutation: Add schedule exception
export const useAddScheduleException = (
  options?: UseMutationOptions<
    { exception_id: string } & Record<string, unknown>,
    Error,
    ScheduleExceptionCreate
  >
) =>
  useMutation({
    mutationKey: ["add-schedule-exception"],
    mutationFn: (payload: ScheduleExceptionCreate) =>
      SchedulingAPI.addScheduleException(payload),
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
