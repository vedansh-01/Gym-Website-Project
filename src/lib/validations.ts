import { z } from 'zod';

/* ─── Auth Schemas ─────────────────────────────────────────── */
export const signUpSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(60, 'Name must be at most 60 characters')
    .trim(),
  email: z
    .string()
    .email('Please enter a valid email address')
    .toLowerCase()
    .trim(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password is too long')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Must contain at least one number'),
});

export const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address').toLowerCase().trim(),
  password: z.string().min(1, 'Password is required'),
});

/* ─── Payment Schema ───────────────────────────────────────── */
export const createOrderSchema = z.object({
  amount: z.number().positive('Amount must be positive').int('Amount must be in paise (integer)'),
  currency: z.string().length(3, 'Currency must be a 3-letter ISO code').default('INR'),
  receipt: z.string().max(40).optional(),
});

/* ─── Generic Pagination ───────────────────────────────────── */
export const paginationSchema = z.object({
  page:  z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
});

/* ─── Exported Types ───────────────────────────────────────── */
export type SignUpInput    = z.infer<typeof signUpSchema>;
export type SignInInput    = z.infer<typeof signInSchema>;
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type PaginationInput  = z.infer<typeof paginationSchema>;
