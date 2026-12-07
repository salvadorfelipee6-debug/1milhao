CREATE TABLE IF NOT EXISTS campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  title varchar(120) NOT NULL,
  description text NOT NULL,
  deliverables text NOT NULL,
  usage_rights text NOT NULL,
  compensation_type varchar(20) NOT NULL CHECK (compensation_type IN ('paid', 'product', 'negotiable')),
  compensation varchar(100) NOT NULL,
  platforms varchar(200) NOT NULL,
  deadline varchar(10) NOT NULL,
  status varchar(20) NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed')),
  created_at timestamp NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS campaigns_brand_idx ON campaigns(brand_id);
CREATE INDEX IF NOT EXISTS campaigns_status_idx ON campaigns(status);
CREATE TABLE IF NOT EXISTS campaign_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  block_id uuid NOT NULL REFERENCES blocks(id) ON DELETE CASCADE,
  message text NOT NULL,
  status varchar(20) NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'shortlisted', 'declined')),
  created_at timestamp NOT NULL DEFAULT now(),
  CONSTRAINT campaign_application_unique UNIQUE (campaign_id, block_id)
);
CREATE INDEX IF NOT EXISTS campaign_applications_campaign_idx ON campaign_applications(campaign_id);
