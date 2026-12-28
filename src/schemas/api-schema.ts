import { z } from 'zod';

export const ApiResponseSchema = z.object({
    success: z.boolean(),
    message: z.string(),
    code: z.string().nullable(),
})

export const PaginationSchema = z.object({
    currentPage: z.number().int(),
    perPage: z.number().int(),
    total: z.number().int(),
    lastPage: z.number().int(),
    nextPageUrl: z.string().nullable(),
    prevPageUrl: z.string().nullable(),
});

export const PagedApiResponseSchema = ApiResponseSchema.extend({
    pagination: PaginationSchema
})