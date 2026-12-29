import { z } from 'zod';

import { MAX_MESSAGE_LENGTH } from './contact.ts';

const contactMessage = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().max(254).pipe(z.email()),
  subject: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(MAX_MESSAGE_LENGTH),
  // Hidden in the form, so only bots fill it in
  leaveEmpty: z.string().optional(),
});

export type ContactMessage = z.infer<typeof contactMessage>;

/** Returns null when a field is missing, too long or not a real email address. */
export function parseContactMessage(input: unknown): ContactMessage | null {
  return contactMessage.safeParse(input).data ?? null;
}
