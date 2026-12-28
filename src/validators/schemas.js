const { z } = require('zod');

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  phone: z.string().min(8).max(20).optional(),
});

const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
});

const refreshSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required'),
});

const roomSchema = z.object({
  room_number: z.string().min(1, 'Room number is required'),
  floor: z.number().int().min(1).default(1),
  monthly_price: z.number().int().positive('Monthly price must be positive'),
  facilities: z.string().optional(),
  status: z.enum(['available', 'occupied', 'maintenance']).optional(),
});

const billSchema = z.object({
  room_id: z.number().int().positive(),
  tenant_id: z.number().int().positive(),
  billing_month: z.string().regex(/^\d{4}-\d{2}$/, 'Format must be YYYY-MM'),
  amount: z.number().int().positive(),
  due_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format must be YYYY-MM-DD'),
});

const ticketSchema = z.object({
  room_id: z.number().int().positive(),
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(5, 'Description must be at least 5 characters'),
  priority: z.enum(['low', 'medium', 'high']).optional(),
});

module.exports = {
  registerSchema,
  loginSchema,
  refreshSchema,
  roomSchema,
  billSchema,
  ticketSchema,
};