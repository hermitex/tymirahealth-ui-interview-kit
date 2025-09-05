import type { InferType } from 'yup';
import { slotsSchema } from '../schema/slotsSchema';

type Slot = InferType<typeof slotsSchema>;

export type { Slot };
