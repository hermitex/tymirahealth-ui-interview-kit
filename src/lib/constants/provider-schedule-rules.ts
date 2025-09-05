export const providerScheduleRules = [
  // Add recurring weekly availability (per weekday).
  {
    schedule_id: 'uuid',
    weekday: 1, // 1 = Monday, 7 = Sunday
    start_local_time: '09:00',
    end_local_time: '17:00',
    capacity: 1,
  },
];
