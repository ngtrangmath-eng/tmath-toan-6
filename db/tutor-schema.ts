import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

// Daily rotating pseudonyms and counters only: no conversation, names or email.
export const tutorUsage = sqliteTable('tutor_usage', {
  bucket: text('bucket').primaryKey(),
  used: integer('used').notNull(),
  expiresAt: integer('expires_at').notNull(),
});

export const schoolRevision = sqliteTable('school_revision', {
  id: integer('id').primaryKey(),
  version: integer('version').notNull().default(0),
  writer: text('writer').notNull().default(''),
});
export const schoolState = sqliteTable('school_state', {
  key: text('key').primaryKey(),
  kind: text('kind').notNull(),
  payload: text('payload').notNull(),
});
export const schoolGuests = sqliteTable('school_guests', {
  key: text('key').primaryKey(),
  payload: text('payload').notNull(),
  expiresAt: integer('expires_at').notNull(),
});
export const schoolLimits = sqliteTable('school_limits', {
  key: text('key').primaryKey(),
  used: integer('used').notNull(),
  expiresAt: integer('expires_at').notNull(),
});
