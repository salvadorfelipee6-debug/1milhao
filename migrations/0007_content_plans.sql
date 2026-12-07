CREATE TABLE IF NOT EXISTS content_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id varchar(255) NOT NULL,
  title varchar(120) NOT NULL,
  caption text NOT NULL,
  platforms varchar(250) NOT NULL,
  media_url text,
  planned_date varchar(10),
  status varchar(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'planned', 'published')),
  created_at timestamp NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS content_plans_user_idx ON content_plans(user_id, created_at);
