import { z } from 'zod';
import { ApiResponseSchema } from './api-schema';

export const LoginRequestSchema = z.object({
    email: z.string(),
    password: z.string()
})

export const LoginFormSchema = LoginRequestSchema.extend({
    remember: z.boolean()
})

export const GymBranchAuthSchema = z.object({
    gymId: z.number(),
    branchId: z.number(),
    branchName: z.string(),
    role: z.number().int()
})

export const UserLoginResponseSchema = z.object({
    id: z.number(),
    email: z.string(),
    firstName: z.string(),
    middleName: z.string().nullable(),
    lastName: z.string(),
    secondLastName: z.string().nullable(),
    profilePhotoUrl: z.string().nullable(),
    lockedUntil: z.coerce.date().nullable(),
    gymId: z.number(),
    gymName: z.string(),
    gymBranches: z.array(GymBranchAuthSchema)
})

export const TokenResponseSchema = z.object({
    token: z.string().nullable(),
    refreshToken: z.string().nullable(),
    selectionToken: z.string().nullable(),
    passwordChangeToken: z.string().nullable(),
    expiresAt: z.coerce.date()
})

export const LoginResponseSchema = z.object({
    nextAction: z.enum([
        "AUTHORIZED",
        "SELECT_BRANCH",
        "CHANGE_PASSWORD",
        "REQUEST_TEMP_PASSWORD",
    ]),
    user: UserLoginResponseSchema.nullable(),
    token: TokenResponseSchema.nullable(),
})

export const LoginAPIResponseSchema = ApiResponseSchema.extend({
    data: LoginResponseSchema
})

export const UserSessionSchema = UserLoginResponseSchema
    .omit({ gymBranches: true })
    .extend({
        branchId: z.number().nullable(),
        branchName: z.string().nullable(),
        role: z.number().int(),
        hasMultipleBranches: z.boolean().default(false),
    });

export const SessionSchema = z.object({
    user: UserSessionSchema,
    token: TokenResponseSchema,
})

export const SelectBranchAPIResponseSchema = ApiResponseSchema.extend({
    data: TokenResponseSchema
})

export const RefreshTokenRequestSchema = z.object({
    refreshToken: z.string()
})

export const RefreshTokenAPIResponseSchema = ApiResponseSchema.extend({
    data: TokenResponseSchema
})

export const LogoutAPIResponseSchema = ApiResponseSchema.extend({
    data: z.null()
})

export const SwitchBranchResponseSchema = z.object({
    gymId: z.number().int(),
    branchId: z.number().int(),
    role: z.number().int(),
    token: z.string(),
    expiresAt: z.coerce.date()
})

export const SwitchBranchAPIResponseSchema = ApiResponseSchema.extend({
    data: SwitchBranchResponseSchema
})