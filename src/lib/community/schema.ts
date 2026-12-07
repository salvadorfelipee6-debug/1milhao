import { pgTable, uuid, varchar, text, integer, boolean, timestamp, jsonb, index, uniqueIndex } from 'drizzle-orm/pg-core'
import { blocks } from '@/lib/db/schema'

export const communityMembers = pgTable('community_members', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: varchar('user_id', { length: 255 }).notNull().unique(),
  blockId: uuid('block_id').references(() => blocks.id, { onDelete: 'set null' }),
  displayName: varchar('display_name', { length: 150 }).notNull(),
  email: varchar('email', { length: 254 }).notNull(),
  phone: varchar('phone', { length: 20 }).notNull(),
  city: varchar('city', { length: 80 }).notNull(),
  state: varchar('state', { length: 2 }).notNull(),
  bio: text('bio').notNull(),
  instagramUrl: text('instagram_url').notNull().default(''),
  tiktokUrl: text('tiktok_url').notNull().default(''),
  youtubeUrl: text('youtube_url').notNull().default(''),
  portfolioUrl: text('portfolio_url').notNull().default(''),
  niches: jsonb('niches').$type<string[]>().notNull().default([]),
  formats: jsonb('formats').$type<string[]>().notNull().default([]),
  platforms: jsonb('platforms').$type<string[]>().notNull().default([]),
  followers: integer('followers').notNull().default(0),
  experience: varchar('experience', { length: 20 }).notNull(),
  availability: varchar('availability', { length: 20 }).notNull().default('available'),
  weeklyHours: integer('weekly_hours').notNull(),
  contactConsent: boolean('contact_consent').notNull().default(false),
  shareConsent: boolean('share_consent').notNull().default(false),
  termsVersion: varchar('terms_version', { length: 30 }).notNull(),
  consentedAt: timestamp('consented_at').notNull().defaultNow(),
  status: varchar('status', { length: 20 }).notNull().default('pending'),
  feedback: text('feedback').notNull().default(''),
  internalNotes: text('internal_notes').notNull().default(''),
  tags: jsonb('tags').$type<string[]>().notNull().default([]),
  reviewedBy: varchar('reviewed_by', { length: 255 }),
  reviewedAt: timestamp('reviewed_at'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, t => ({ statusIdx: index('community_members_status_idx').on(t.status), stateIdx: index('community_members_state_idx').on(t.state) }))

export const communityLists = pgTable('community_lists', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 120 }).notNull(),
  brandName: varchar('brand_name', { length: 150 }).notNull(),
  description: text('description').notNull(),
  createdBy: varchar('created_by', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

export const communityListMembers = pgTable('community_list_members', {
  id: uuid('id').primaryKey().defaultRandom(),
  listId: uuid('list_id').notNull().references(() => communityLists.id, { onDelete: 'cascade' }),
  memberId: uuid('member_id').notNull().references(() => communityMembers.id, { onDelete: 'cascade' }),
  addedAt: timestamp('added_at').notNull().defaultNow(),
}, t => ({ uniqueMember: uniqueIndex('community_list_member_unique').on(t.listId, t.memberId) }))

export const communityPrograms = pgTable('community_programs', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: varchar('title', { length: 120 }).notNull(),
  brandName: varchar('brand_name', { length: 150 }).notNull(),
  description: text('description').notNull(),
  brief: text('brief').notNull(),
  compensation: text('compensation').notNull(),
  paymentTerms: text('payment_terms').notNull(),
  usageRights: text('usage_rights').notNull(),
  productUrl: text('product_url').notNull().default(''),
  affiliateUrl: text('affiliate_url').notNull().default(''),
  samplePolicy: text('sample_policy').notNull(),
  niches: jsonb('niches').$type<string[]>().notNull().default([]),
  platforms: jsonb('platforms').$type<string[]>().notNull().default([]),
  deadline: varchar('deadline', { length: 10 }).notNull(),
  status: varchar('status', { length: 20 }).notNull().default('draft'),
  createdBy: varchar('created_by', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, t => ({ statusIdx: index('community_programs_status_idx').on(t.status) }))

export const communityInvites = pgTable('community_invites', {
  id: uuid('id').primaryKey().defaultRandom(),
  programId: uuid('program_id').notNull().references(() => communityPrograms.id, { onDelete: 'cascade' }),
  memberId: uuid('member_id').notNull().references(() => communityMembers.id, { onDelete: 'cascade' }),
  status: varchar('status', { length: 20 }).notNull().default('invited'),
  response: text('response').notNull().default(''),
  affiliateUrl: text('affiliate_url').notNull().default(''),
  sampleStage: varchar('sample_stage', { length: 20 }).notNull().default('not_required'),
  trackingUrl: text('tracking_url').notNull().default(''),
  operationalNotes: text('operational_notes').notNull().default(''),
  invitedBy: varchar('invited_by', { length: 255 }).notNull(),
  invitedAt: timestamp('invited_at').notNull().defaultNow(),
  respondedAt: timestamp('responded_at'),
}, t => ({ uniqueInvite: uniqueIndex('community_invite_unique').on(t.programId, t.memberId), memberIdx: index('community_invites_member_idx').on(t.memberId) }))

export const communitySubmissions = pgTable('community_submissions', {
  id: uuid('id').primaryKey().defaultRandom(),
  inviteId: uuid('invite_id').notNull().references(() => communityInvites.id, { onDelete: 'cascade' }),
  url: text('url').notNull(),
  notes: text('notes').notNull(),
  status: varchar('status', { length: 20 }).notNull().default('submitted'),
  feedback: text('feedback').notNull().default(''),
  createdAt: timestamp('created_at').notNull().defaultNow(),
}, t => ({ inviteIdx: index('community_submissions_invite_idx').on(t.inviteId) }))

export const communityPosts = pgTable('community_posts', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: varchar('title', { length: 150 }).notNull(),
  body: text('body').notNull(),
  url: text('url').notNull().default(''),
  pinned: boolean('pinned').notNull().default(false),
  status: varchar('status', { length: 20 }).notNull().default('published'),
  createdBy: varchar('created_by', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

export const communityQuestions = pgTable('community_questions', {
  id: uuid('id').primaryKey().defaultRandom(),
  memberId: uuid('member_id').notNull().references(() => communityMembers.id, { onDelete: 'cascade' }),
  body: text('body').notNull(),
  answer: text('answer').notNull().default(''),
  answeredBy: varchar('answered_by', { length: 255 }),
  answeredAt: timestamp('answered_at'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

export const communityLessonProgress = pgTable('community_lesson_progress', {
  id: uuid('id').primaryKey().defaultRandom(),
  memberId: uuid('member_id').notNull().references(() => communityMembers.id, { onDelete: 'cascade' }),
  lessonId: varchar('lesson_id', { length: 60 }).notNull(),
  completedAt: timestamp('completed_at').notNull().defaultNow(),
}, t => ({ uniqueLesson: uniqueIndex('community_lesson_unique').on(t.memberId, t.lessonId) }))

export const communityAudit = pgTable('community_audit', {
  id: uuid('id').primaryKey().defaultRandom(),
  actorId: varchar('actor_id', { length: 255 }).notNull(),
  action: varchar('action', { length: 60 }).notNull(),
  entityId: uuid('entity_id').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

export type CommunityMember = typeof communityMembers.$inferSelect
export type CommunityProgram = typeof communityPrograms.$inferSelect
