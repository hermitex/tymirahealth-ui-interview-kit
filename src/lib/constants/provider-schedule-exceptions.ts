export const providerScheduleExceptions = [
  // Override a single date’s availability (e.g., holiday, partial day).
  {
    schedule_id: 'uuid',
    date_local: '2025-09-05',
    is_open: false,
    note: 'Public Holiday',
  },
  // Or allow only specific hours that day:
  {
    schedule_id: 'uuid',
    date_local: '2025-09-07',
    is_open: true,
    start_local_time: '10:00',
    end_local_time: '14:00',
    note: 'Special Sunday Clinic',
  },
];
