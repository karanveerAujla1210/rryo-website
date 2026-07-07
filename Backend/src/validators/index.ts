import { z } from 'zod';

export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const RegisterSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  firstName: z.string().min(2, 'First name required'),
  lastName: z.string().min(2, 'Last name required'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Invalid phone number'),
});

export const RefreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token required'),
});

export const CreateCustomerSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().regex(/^[0-9]{10}$/),
  dateOfBirth: z.string().datetime().optional(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
});

export const CreateLoanSchema = z.object({
  customerId: z.string().min(1),
  loanType: z.enum(['PERSONAL', 'BUSINESS', 'HOME', 'AUTO', 'EDUCATION', 'GOLD', 'SUPPLY_CHAIN']),
  principalAmount: z.number().min(1000),
  interestRate: z.number().min(0).max(50),
  tenure: z.number().min(3).max(360),
});

export type LoginInput = z.infer<typeof LoginSchema>;
export type RegisterInput = z.infer<typeof RegisterSchema>;
export type RefreshTokenInput = z.infer<typeof RefreshTokenSchema>;
export type CreateCustomerInput = z.infer<typeof CreateCustomerSchema>;
export type CreateLoanInput = z.infer<typeof CreateLoanSchema>;
