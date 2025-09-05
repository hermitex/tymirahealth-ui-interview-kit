export interface ScheduleBlock {
  id: string;
  provider_id: string;
  organization_id: string;
  organization_location_id: string;
  organization_department_id: string;
  delivery_modality_id: string;
  timezone: string;
  slot_granularity_minutes: number;
  default_duration_minutes: number;
  buffer_before_minutes: number;
  buffer_after_minutes: number;
  max_daily_appointments: number;
  min_lead_time_minutes: number;
  max_book_ahead_days: number;
  is_active: boolean;
}

export interface Provider {
  id: string;
  name: string;
  email: string;
}

export interface Slot {
  id: string;
  providerId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  isAvailable: boolean;
  isBooked: boolean;
}

export interface SlotGenerationRequest {
  providerId: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
}

export interface ApiError {
  type: string;
  detail: string;
  field: string;
}

export interface Rule {
  id: string;
  schedule_id: string;
  weekday: number; // 1-7 (Monday-Sunday)
  start_local_time: string; // HH:MM format
  end_local_time: string; // HH:MM format
  capacity: number;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: ApiError[];
}