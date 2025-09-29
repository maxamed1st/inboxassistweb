import { integer, pgTable, varchar, timestamp } from 'drizzle-orm/pg-core';

export const waitlistEmails = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  email: varchar({ length: 255 }).notNull().unique(),
  createdAt: timestamp('created_at').defaultNow(),
});