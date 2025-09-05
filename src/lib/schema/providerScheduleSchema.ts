import * as yup from 'yup';

export const provideScheduleSchema = yup
  .object({
    provider_id: yup
      .string()
      .uuid('Invalid provider_id')
      .required('provider_id is required'),
    organization_id: yup
      .string()
      .uuid('Invalid organization_id')
      .required('organization_id is required'),
    timezone: yup.string().required('timezone is required'),
    slot_granularity_minutes: yup
      .number()
      .integer('Must be an integer')
      .positive('Must be positive')
      .required('slot_granularity_minutes is required'),
    default_duration_minutes: yup
      .number()
      .integer('Must be an integer')
      .positive('Must be positive')
      .required('default_duration_minutes is required'),
    buffer_before_minutes: yup
      .number()
      .integer('Must be an integer')
      .min(0, 'Must be >= 0')
      .required('buffer_before_minutes is required'),
    buffer_after_minutes: yup
      .number()
      .integer('Must be an integer')
      .min(0, 'Must be >= 0')
      .required('buffer_after_minutes is required'),
    max_daily_appointments: yup
      .number()
      .integer('Must be an integer')
      .min(1, 'Must be at least 1')
      .required('max_daily_appointments is required'),
    max_book_ahead_days: yup
      .number()
      .integer('Must be an integer')
      .min(1, 'Must be at least 1')
      .required('max_book_ahead_days is required'),
    is_active: yup.boolean().required('is_active is required'),
  })
  .required();
