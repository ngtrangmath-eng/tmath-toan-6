import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

// Daily rotating pseudonyms and counters only: no conversation, names or email.
export const tutorUsage = sqliteTable('tutor_usage', {
  bucket: text('bucket').primaryKey(),
  used: integer('used').notNull(),
  expiresAt: integer('expires_at').notNull(),
});
