import { z } from 'zod';

import { dateStringSchema } from './date_string_schema';

export const priceScheduleSchema = z.object({
  startDate: dateStringSchema,
  endDate: dateStringSchema,
  priceClass: z.string(),
});

export type PriceSchedule = z.infer<typeof priceScheduleSchema>;
