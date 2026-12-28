import { z } from 'zod'
import { ApiResponseSchema } from './api-schema'

export const BranchSchema = z.object({
    branchId: z.number(),
    gymId: z.number(),
    branchName: z.string(),
    address: z.string().nullable(),
    isMain: z.boolean()
})

export const ListBranchesAPIResponseSchema = ApiResponseSchema.extend({
    data: z.array(BranchSchema)
})