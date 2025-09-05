import * as yup from 'yup';

export const slotsFormSchema = yup
  .object({
    provider_id: yup
      .string()
      .uuid('Invalid provider_id')
      .required('provider_id is required'),
    organization_id: yup
      .string()
      .uuid('Invalid organization_id')
      .required('organization_id is required'),
    from_date: yup.date().required('from_date is required'),
    to_date: yup
      .date()
      .min(yup.ref('from_date'), 'to_date must be after from_date')
      .required('to_date is required'),
  })
  .required();

