import { z } from 'zod';
import type { LoginAPIResponseSchema, LoginFormSchema, LoginRequestSchema, LoginResponseSchema } from '../schemas/auth-schema';
import type { LayoutSchema } from '../schemas/layout-schema';

export type LoginRequest = z.infer<typeof LoginRequestSchema>
export type LoginForm = z.infer<typeof LoginFormSchema>
export type LoginResponse = z.infer<typeof LoginResponseSchema>
export type LoginAPIResponse = z.infer<typeof LoginAPIResponseSchema>

export type Layout = z.infer<typeof LayoutSchema>