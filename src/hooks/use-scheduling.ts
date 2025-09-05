import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { schedulingApi } from '@/data-access-layer/api-wrapper';
import { ScheduleBlock, SlotGenerationRequest } from '@/types/scheduling';
import { useSchedulingStore } from '@/store/scheduling-store';

export function useProviderSchedules(providerId: string) {
  const { setScheduleBlocks, setError } = useSchedulingStore();

  return useQuery({
    queryKey: ['provider-schedules', providerId],
    queryFn: async () => {
      const response = await schedulingApi.getProviderSchedules(providerId);
      setScheduleBlocks(response.data);
      return response.data;
    },
    enabled: !!providerId,
    onError: (error: Error) => {
      setError(error.message);
    },
  });
}

export function useCreateScheduleBlock(providerId: string) {
  const queryClient = useQueryClient();
  const { addScheduleBlock, setError } = useSchedulingStore();

  return useMutation({
    mutationFn: (schedule: Omit<ScheduleBlock, 'id'>) =>
      schedulingApi.createScheduleBlock(providerId, schedule),
    onSuccess: (response) => {
      addScheduleBlock(response.data);
      queryClient.invalidateQueries({ queryKey: ['provider-schedules', providerId] });
    },
    onError: (error: Error) => {
      setError(error.message);
    },
  });
}

export function useUpdateScheduleBlock(providerId: string) {
  const queryClient = useQueryClient();
  const { updateScheduleBlock, setError } = useSchedulingStore();

  return useMutation({
    mutationFn: ({ scheduleId, updates }: { scheduleId: string; updates: Partial<ScheduleBlock> }) =>
      schedulingApi.updateScheduleBlock(providerId, scheduleId, updates),
    onSuccess: (response, variables) => {
      updateScheduleBlock(variables.scheduleId, response.data);
      queryClient.invalidateQueries({ queryKey: ['provider-schedules', providerId] });
    },
    onError: (error: Error) => {
      setError(error.message);
    },
  });
}

export function useDeleteScheduleBlock(providerId: string) {
  const queryClient = useQueryClient();
  const { removeScheduleBlock, setError } = useSchedulingStore();

  return useMutation({
    mutationFn: (scheduleId: string) =>
      schedulingApi.deleteScheduleBlock(providerId, scheduleId),
    onSuccess: (_, scheduleId) => {
      removeScheduleBlock(scheduleId);
      queryClient.invalidateQueries({ queryKey: ['provider-schedules', providerId] });
    },
    onError: (error: Error) => {
      setError(error.message);
    },
  });
}

export function useGenerateSlots() {
  const { setGeneratedSlots, setError } = useSchedulingStore();

  return useMutation({
    mutationFn: (request: SlotGenerationRequest) =>
      schedulingApi.generateSlots(request),
    onSuccess: (response) => {
      setGeneratedSlots(response.data);
    },
    onError: (error: Error) => {
      setError(error.message);
    },
  });
}
