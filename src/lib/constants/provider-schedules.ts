export const providerSchedules = [
  // overall scheduling configuration for a provider.
  {
    provider_id: 'uuid',
    organization_id: 'uuid',
    timezone: 'Africa/Nairobi',
    slot_granularity_minutes: 15,
    default_duration_minutes: 30,
    buffer_before_minutes: 5,
    buffer_after_minutes: 5,
    max_daily_appointments: 10,
    max_book_ahead_days: 30,
    is_active: true,
  },
];