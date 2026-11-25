import { z } from 'zod';
import { ApiResponseSchema } from './api-schema';

export const LoginRequestSchema = z.object({
    email: z.string(),
    password: z.string()
})

export const LoginFormSchema = LoginRequestSchema.extend({
    remember: z.boolean()
})

export const UserLoginResponseSchema = z.object({
    id: z.number(),
    email: z.string(),
    firstName: z.string(),
    middleName: z.string().nullable(),
    lastName: z.string(),
    secondLastName: z.string().nullable(),
    profilePhotoUrl: z.string().nullable(),
    isActive: z.literal(true),
    emailVerifiedAt: z.coerce.date().nullable(),
    lastLoginAt: z.coerce.date().nullable()
})

export const LoginResponseSchema = z.object({
    user: UserLoginResponseSchema,
    token: z.string(),
    expiresAt: z.coerce.date()
})

export const LoginAPIResponseSchema = ApiResponseSchema.extend({
    data: LoginResponseSchema
})