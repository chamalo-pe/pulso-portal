import { z } from 'zod';
import type { GymBranchAuthSchema, LoginAPIResponseSchema, LoginFormSchema, LoginRequestSchema, LoginResponseSchema, LogoutAPIResponseSchema, RefreshTokenAPIResponseSchema, RefreshTokenRequestSchema, SelectBranchAPIResponseSchema, SessionSchema, SwitchBranchAPIResponseSchema, TokenResponseSchema } from '../schemas/auth-schema';
import type { LayoutSchema } from '../schemas/layout-schema';
import type { BranchSchema, ListBranchesAPIResponseSchema } from '../schemas/gym-schema';
import type { FilterUsersSchema, GetUsersAPIResponseSchema, UserPortalSchema } from '../schemas/user-schema';
import type { PaginationSchema } from '../schemas/api-schema';

//Api
export type Pagination = z.infer<typeof PaginationSchema>

//Auth
export type LoginRequest = z.infer<typeof LoginRequestSchema>
export type LoginForm = z.infer<typeof LoginFormSchema>
export type GymBranchAuth = z.infer<typeof GymBranchAuthSchema>
export type Session = z.infer<typeof SessionSchema>
export type LoginResponse = z.infer<typeof LoginResponseSchema>
export type LoginAPIResponse = z.infer<typeof LoginAPIResponseSchema>
export type TokenResponse = z.infer<typeof TokenResponseSchema>
export type SelectBranchAPIResponse = z.infer<typeof SelectBranchAPIResponseSchema>
export type RefreshTokenRequest = z.infer<typeof RefreshTokenRequestSchema>
export type RefreshTokenAPIResponse = z.infer<typeof RefreshTokenAPIResponseSchema>
export type LogoutAPIResponse = z.infer<typeof LogoutAPIResponseSchema>
export type SwitchBranchAPIResponse = z.infer<typeof SwitchBranchAPIResponseSchema>

//Layout
export type Layout = z.infer<typeof LayoutSchema>

//Gym
export type Branch = z.infer<typeof BranchSchema>
export type ListBranchesAPIResponse = z.infer<typeof ListBranchesAPIResponseSchema>

//Users
export type FilterUsers = z.infer<typeof FilterUsersSchema>
export type UserPortal = z.infer<typeof UserPortalSchema>
export type GetUsersAPIResponse = z.infer<typeof GetUsersAPIResponseSchema>