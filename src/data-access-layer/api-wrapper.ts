import { ScheduleBlock, Slot, SlotGenerationRequest, Rule, ApiResponse } from '@/types/scheduling';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api/v1';

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new ApiError(response.status, `API Error: ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}

export const schedulingApi = {
  // GET /api/v1/providers/{id}/schedules
  getProviderSchedules: async (providerId: string): Promise<ApiResponse<ScheduleBlock[]>> => {
    return apiRequest(`/providers/${providerId}/schedules`);
  },

  // POST /api/v1/providers/{id}/schedules
  createScheduleBlock: async (providerId: string, schedule: Omit<ScheduleBlock, 'id'>): Promise<ApiResponse<ScheduleBlock>> => {
    return apiRequest(`/providers/${providerId}/schedules`, {
      method: 'POST',
      body: JSON.stringify(schedule),
    });
  },

  // PUT /api/v1/providers/{id}/schedules/{scheduleId}
  updateScheduleBlock: async (providerId: string, scheduleId: string, schedule: Partial<ScheduleBlock>): Promise<ApiResponse<ScheduleBlock>> => {
    return apiRequest(`/providers/${providerId}/schedules/${scheduleId}`, {
      method: 'PUT',
      body: JSON.stringify(schedule),
    });
  },

  // DELETE /api/v1/providers/{id}/schedules/{scheduleId}
  deleteScheduleBlock: async (providerId: string, scheduleId: string): Promise<ApiResponse<void>> => {
    return apiRequest(`/providers/${providerId}/schedules/${scheduleId}`, {
      method: 'DELETE',
    });
  },

  // POST /api/v1/slots/generate
  generateSlots: async (request: SlotGenerationRequest): Promise<ApiResponse<Slot[]>> => {
    return apiRequest('/slots/generate', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  },

  // GET /api/v1/provider-schedule-rules/schedule/{schedule_id}
  getScheduleRules: async (scheduleId: string): Promise<ApiResponse<Rule[]>> => {
    return apiRequest(`/provider-schedule-rules/schedule/${scheduleId}`);
  },
};