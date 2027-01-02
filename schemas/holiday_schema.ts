import { z } from 'zod';

import { dateStringSchema } from './date_string_schema';

export const holidaySchema = z.object({
  date: dateStringSchema,
  name: z.string(),
});

export type Holiday = z.infer<typeof holidaySchema>;
