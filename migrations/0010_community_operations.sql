ALTER TABLE community_invites ADD COLUMN IF NOT EXISTS affiliate_url text NOT NULL DEFAULT '';
ALTER TABLE community_invites ADD COLUMN IF NOT EXISTS sample_stage varchar(20) NOT NULL DEFAULT 'not_required';
ALTER TABLE community_invites ADD COLUMN IF NOT EXISTS tracking_url text NOT NULL DEFAULT '';
ALTER TABLE community_invites ADD COLUMN IF NOT EXISTS operational_notes text NOT NULL DEFAULT '';
