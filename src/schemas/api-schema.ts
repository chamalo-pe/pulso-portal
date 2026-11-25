import { z } from 'zod';

export const ApiResponseSchema = z.object({
    success: z.boolean(),
    message: z.string(),
})

export const PaginationSchema = z.object({
    current_page: z.number().int(),
    per_page: z.number().int(),
    total: z.number().int(),
    last_page: z.number().int(),
    next_page_url: z.string().nullable(),
    prev_page_url: z.string().nullable(),
});

export const PagedApiResponseSchema = ApiResponseSchema.extend({
    pagination: PaginationSchema
})