export type NewProviderSchedule = {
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
};

export type CreateProviderScheduleSuccessResponse = {
  success: boolean;
  message: "string";
  data: {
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
  };
  errors: [
    {
      type: "string";
      detail: "string";
      field: "string";
    }
  ];
};

export type NewWeeklyScheduleRule = {
  schedule_id: string;
  weekday: number; // 1 = Monday, 7 = Sunday
  start_local_time: number;
  end_local_time: number;
  capacity: number;
};

export type NewScheduleException = {
  schedule_id: string; // YYYY-MM-DD
  date_local: string; // YYYY-MM-DD
  is_open: boolean;
  start_local_time?: string;
  end_local_time?: string;
  note: string;
};

export type GenerateProvideScheduleSlots = {
  provider_id: string;
  organization_id: string;
  from_date: string;
  to_date: string;
};
