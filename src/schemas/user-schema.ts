import { z } from 'zod'
import { PagedApiResponseSchema } from './api-schema'

export const FilterUsersSchema = z.object({
    page: z.number().int(),
    pageSize: z.number().int(),
    search: z.string().nullable(),
    role: z.literal(["admin", "receptionist"]).nullable(),
    branchId: z.number().int().nullable(),
    status: z.literal(["all", "enabled", "disabled"])
})

export const UserAccessPortalSchema = z.object({
    accessId: z.number().int(),
    branchId: z.number().int(),
    branchName: z.string(),
    isActive: z.boolean(),
    roles: z.array(z.string())
})

export const UserPortalSchema = z.object({
    userId: z.number().int(),
    firstName: z.string(),
    middleName: z.string().nullable(),
    lastName: z.string(),
    secondLastName: z.string().nullable(),
    documentType: z.string(),
    documentNumber: z.string(),
    email: z.email(),
    phone: z.string(),
    profilePhotoUrl: z.string().nullable(),
    isUserActive: z.boolean(),
    lastLoginAt: z.coerce.date().nullable(),
    createdAt: z.coerce.date(),
    credentialStatus: z.literal(["NOT_CONFIGURED", "TEMP_EXPIRED", "CHANGE_REQUIRED", "CONFIGURED"]),
    accesses: z.array(UserAccessPortalSchema)
})

export const GetUsersAPIResponseSchema = PagedApiResponseSchema.extend({
    data: z.array(UserPortalSchema)
})