export interface ProviderScheduleCreate {
  provider_id: string;
  organization_id: string;
  timezone: string;
  slot_granularity_minutes: number;
  default_duration_minutes: number;
  buffer_before_minutes: number;
  buffer_after_minutes: number;
  max_daily_appointments: number;
  max_book_ahead_days: number;
  is_active: boolean;
}

export interface ScheduleRuleCreate {
  schedule_id: string;
  weekday: number;
  start_local_time: string;
  end_local_time: string;
  capacity: number;
}

export interface ScheduleExceptionCreate {
  schedule_id: string;
  date_local: string;
  is_open: boolean;
  start_local_time?: string;
  end_local_time?: string;
  note?: string;
}

export interface SlotGenerationRequest {
  provider_id: string;
  organization_id: string;
  from_date: string;
  to_date: string;
}

export interface ProviderScheduleBlock {
  weekday: number;
  start_local_time: string;
  end_local_time: string;
  capacity: number;
}

export interface GeneratedSlot {
  slot_id: string;
  start_local: string;
  end_local: string;
  is_booked: boolean;
}
