ALTER TABLE blocks ADD COLUMN IF NOT EXISTS primary_platform varchar(20) NOT NULL DEFAULT 'instagram';
CREATE UNIQUE INDEX IF NOT EXISTS blocks_free_creator_user_unique ON blocks(user_id) WHERE pixel_count = 0 AND user_id <> 'anonymous';
