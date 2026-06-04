import { z } from 'zod';
import type { Resolver } from 'react-hook-form';

const integerCm = z
  .number({ invalid_type_error: 'Required' })
  .int('Whole numbers only')
  .positive('Must be greater than 0');

export const spaceFormSchema = z.object({
  name: z.string().min(1, 'Space name is required'),
  length: integerCm,
  width: integerCm,
  height: z.number().int().positive().optional(),
  estimatedLightExposure: z.enum([
    'Full Sun',
    'Partial Sun',
    'Partial Shade',
    'Full Shade',
  ]),
  climateZone: z.string().optional(),
  primaryPhotoUrl: z.string().url('Enter a valid URL').optional().or(z.literal('')),
  notes: z.string().optional(),
});

export type SpaceFormValues = z.infer<typeof spaceFormSchema>;

/** Lightweight zod resolver for react-hook-form (avoids extra dependency). */
export const spaceFormResolver: Resolver<SpaceFormValues> = (values) => {
  const result = spaceFormSchema.safeParse(values);
  if (result.success) {
    return { values: result.data, errors: {} };
  }
  const errors: Record<string, { type: string; message: string }> = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0]);
    if (!errors[key]) {
      errors[key] = { type: issue.code, message: issue.message };
    }
  }
  return { values: {}, errors: errors as never };
};
