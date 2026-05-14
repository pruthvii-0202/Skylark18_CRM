import { z } from 'zod';

export const createLeadSchema = z.object({
  full_name: z.string().trim().min(1, { message: 'full_name_required' }).max(100, { message: 'full_name_too_long' }),
  phone_e164: z.string().optional().refine(value => value === undefined || /^\+[1-9]\d{7,14}$/.test(value), { message: 'invalid_phone_format' }),
  email: z.string().optional().refine(value => value === undefined || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), { message: 'invalid_email_format' }),
  whatsapp_opt_in: z.boolean().optional().default(false),
  preferred_contact_method: z.enum(['phone', 'email', 'whatsapp']).optional().default('phone'),
  notes: z.string().optional().max(1000, { message: 'notes_too_long' }),
  assigned_agent_id: z.string().uuid().optional().refine(value => value === undefined || value !== undefined, { message: 'forbidden_field_for_role' }),
});