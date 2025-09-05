import { GET, POST } from "@/config";
import {
  GeneratedSlot,
  ProviderScheduleBlock,
  ProviderScheduleCreate,
  SlotGenerationRequest,
} from "./types";

export const SchedulingAPI = {
  async getProviderSchedules(providerId: string) {
    const { data } = await GET<ProviderScheduleBlock[]>(
      `/api/v1/providers/${providerId}/schedules`
    );
    return data;
  },

  async createProviderSchedule(payload: ProviderScheduleCreate) {
    const { data } = await POST<ProviderScheduleCreate & { id: string }>(
      `/api/v1/provider-schedules/`,
      payload
    );
    return data;
  },

  async generateSlots(payload: SlotGenerationRequest) {
    const { data } = await POST<GeneratedSlot[]>(
      `/api/v1/slot-generation`,
      payload
    );
    return data;
  },
};
