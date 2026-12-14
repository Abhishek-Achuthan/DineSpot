import * as z from 'zod'

export const validateIdSchema = z.coerce.number().int().positive();
