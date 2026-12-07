CREATE TABLE IF NOT EXISTS community_members (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id varchar(255) NOT NULL UNIQUE,
 block_id uuid REFERENCES blocks(id) ON DELETE SET NULL,
 display_name varchar(150) NOT NULL, email varchar(254) NOT NULL, phone varchar(20) NOT NULL,
 city varchar(80) NOT NULL, state varchar(2) NOT NULL, bio text NOT NULL,
 instagram_url text NOT NULL DEFAULT '', tiktok_url text NOT NULL DEFAULT '', youtube_url text NOT NULL DEFAULT '', portfolio_url text NOT NULL DEFAULT '',
 niches jsonb NOT NULL DEFAULT '[]', formats jsonb NOT NULL DEFAULT '[]', platforms jsonb NOT NULL DEFAULT '[]',
 followers integer NOT NULL DEFAULT 0 CHECK (followers >= 0), experience varchar(20) NOT NULL CHECK (experience IN ('beginner','some','experienced')),
 availability varchar(20) NOT NULL DEFAULT 'available' CHECK (availability IN ('available','busy')), weekly_hours integer NOT NULL CHECK (weekly_hours BETWEEN 1 AND 80),
 contact_consent boolean NOT NULL DEFAULT false, share_consent boolean NOT NULL DEFAULT false, terms_version varchar(30) NOT NULL, consented_at timestamp NOT NULL DEFAULT now(),
 status varchar(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','paused','declined','withdrawn')),
 feedback text NOT NULL DEFAULT '', internal_notes text NOT NULL DEFAULT '', tags jsonb NOT NULL DEFAULT '[]',
 reviewed_by varchar(255), reviewed_at timestamp, created_at timestamp NOT NULL DEFAULT now(), updated_at timestamp NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS community_members_status_idx ON community_members(status);
CREATE INDEX IF NOT EXISTS community_members_state_idx ON community_members(state);
CREATE TABLE IF NOT EXISTS community_lists (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name varchar(120) NOT NULL, brand_name varchar(150) NOT NULL, description text NOT NULL,
 created_by varchar(255) NOT NULL, created_at timestamp NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS community_list_members (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), list_id uuid NOT NULL REFERENCES community_lists(id) ON DELETE CASCADE,
 member_id uuid NOT NULL REFERENCES community_members(id) ON DELETE CASCADE, added_at timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS community_list_member_unique ON community_list_members(list_id,member_id);
CREATE TABLE IF NOT EXISTS community_programs (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), title varchar(120) NOT NULL, brand_name varchar(150) NOT NULL,
 description text NOT NULL, brief text NOT NULL, compensation text NOT NULL, payment_terms text NOT NULL, usage_rights text NOT NULL, sample_policy text NOT NULL,
 product_url text NOT NULL DEFAULT '', affiliate_url text NOT NULL DEFAULT '', niches jsonb NOT NULL DEFAULT '[]', platforms jsonb NOT NULL DEFAULT '[]',
 deadline varchar(10) NOT NULL, status varchar(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','open','closed')),
 created_by varchar(255) NOT NULL, created_at timestamp NOT NULL DEFAULT now(), updated_at timestamp NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS community_programs_status_idx ON community_programs(status);
CREATE TABLE IF NOT EXISTS community_invites (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), program_id uuid NOT NULL REFERENCES community_programs(id) ON DELETE CASCADE,
 member_id uuid NOT NULL REFERENCES community_members(id) ON DELETE CASCADE,
 status varchar(20) NOT NULL DEFAULT 'invited' CHECK (status IN ('invited','accepted','declined')), response text NOT NULL DEFAULT '',
 invited_by varchar(255) NOT NULL, invited_at timestamp NOT NULL DEFAULT now(), responded_at timestamp
);
CREATE UNIQUE INDEX IF NOT EXISTS community_invite_unique ON community_invites(program_id,member_id);
CREATE INDEX IF NOT EXISTS community_invites_member_idx ON community_invites(member_id);
CREATE TABLE IF NOT EXISTS community_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), invite_id uuid NOT NULL REFERENCES community_invites(id) ON DELETE CASCADE,
 url text NOT NULL, notes text NOT NULL, status varchar(20) NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted','approved','changes_requested')),
 feedback text NOT NULL DEFAULT '', created_at timestamp NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS community_submissions_invite_idx ON community_submissions(invite_id);
CREATE TABLE IF NOT EXISTS community_posts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), title varchar(150) NOT NULL, body text NOT NULL, url text NOT NULL DEFAULT '',
 pinned boolean NOT NULL DEFAULT false, status varchar(20) NOT NULL DEFAULT 'published' CHECK (status IN ('published','archived')),
 created_by varchar(255) NOT NULL, created_at timestamp NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS community_questions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), member_id uuid NOT NULL REFERENCES community_members(id) ON DELETE CASCADE,
 body text NOT NULL, answer text NOT NULL DEFAULT '', answered_by varchar(255), answered_at timestamp, created_at timestamp NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS community_lesson_progress (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), member_id uuid NOT NULL REFERENCES community_members(id) ON DELETE CASCADE,
 lesson_id varchar(60) NOT NULL, completed_at timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS community_lesson_unique ON community_lesson_progress(member_id,lesson_id);
CREATE TABLE IF NOT EXISTS community_audit (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), actor_id varchar(255) NOT NULL, action varchar(60) NOT NULL,
 entity_id uuid NOT NULL, created_at timestamp NOT NULL DEFAULT now()
);
