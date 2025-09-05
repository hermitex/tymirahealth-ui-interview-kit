import * as yup from 'yup';

export const providerScheduleRulesSchema = yup
  .object({
    schedule_id: yup
      .string()
      .uuid('Invalid schedule_id')
      .required('schedule_id is required'),
    weekday: yup
      .number()
      .integer('Must be an integer')
      .min(1, 'weekday must be between 1 (Monday) and 7 (Sunday)')
      .max(7, 'weekday must be between 1 (Monday) and 7 (Sunday)')
      .required('weekday is required'),
    start_local_time: yup
      .string()
      .matches(
        /^([01]\d|2[0-3]):([0-5]\d)$/,
        'Invalid time format, must be HH:mm'
      )
      .required('start_local_time is required'),
    end_local_time: yup
      .string()
      .matches(
        /^([01]\d|2[0-3]):([0-5]\d)$/,
        'Invalid time format, must be HH:mm'
      )
      .required('end_local_time is required'),
    capacity: yup
      .number()
      .integer('Must be an integer')
      .min(1, 'capacity must be at least 1')
      .required('capacity is required'),
  })
  .required();
