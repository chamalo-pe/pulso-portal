import { z } from 'zod';
import type { LoginAPIResponseSchema, LoginFormSchema, LoginRequestSchema, LoginResponseSchema } from '../schemas/auth-schema';
import type { LoginForm } from '../components/Forms/Login/LoginForm';

export type LoginRequest = z.infer<typeof LoginRequestSchema>
export type LoginForm = z.infer<typeof LoginFormSchema>
export type LoginResponse = z.infer<typeof LoginResponseSchema>
export type LoginAPIResponse = z.infer<typeof LoginAPIResponseSchema>