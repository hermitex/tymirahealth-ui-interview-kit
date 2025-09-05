import { GET, POST } from "@/config";
import {
  GeneratedSlot,
  ProviderScheduleBlock,
  ProviderScheduleCreate,
  ScheduleExceptionCreate,
  ScheduleRuleCreate,
  SlotGenerationRequest,
} from "./types";

export const SchedulingAPI = {
  // 1) Get provider weekly schedules/blocks
  async getProviderSchedules(providerId: string) {
    const { data } = await GET<ProviderScheduleBlock[]>(
      `/api/v1/providers/${providerId}/schedules`
    );
    return data;
  },

  // 2) Create provider schedule container
  async createProviderSchedule(payload: ProviderScheduleCreate) {
    const { data } = await POST(`/api/v1/provider-schedules/`, payload);
    return data as { schedule_id: string } & Record<string, unknown>;
  },

  // 3) Add recurring weekly rule
  async addWeeklyRule(payload: ScheduleRuleCreate) {
    const { data } = await POST(`/api/v1/provider-schedule-rules/`, payload);
    return data as { rule_id: string } & Record<string, unknown>;
  },

  // 4) Add schedule exception (date-specific override)
  async addScheduleException(payload: ScheduleExceptionCreate) {
    const { data } = await POST(
      `/api/v1/provider-schedule-exceptions/`,
      payload
    );
    return data as { exception_id: string } & Record<string, unknown>;
  },

  // 5) Generate slots for date range
  async generateSlots(payload: SlotGenerationRequest) {
    const { data } = await POST<GeneratedSlot[]>(
      `/api/v1/slot-generation`,
      payload
    );
    return data;
  },
};
