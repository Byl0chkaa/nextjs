import { z } from 'zod';

export const CarSchema = z.object({
  name: z.string().regex(/^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$/).min(1, 'Min length 1').max(20, 'Max length 20'),
    price: z.number().min(1).max(1000000,'Min price 1, Max price 1000000'),
    year: z.number().min(1990).max(2026, 'Min year 1990, Max year 2026'),
});

export type CarFormData = z.infer<typeof CarSchema>;