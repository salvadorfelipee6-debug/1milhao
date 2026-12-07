CREATE TABLE IF NOT EXISTS campaign_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  reporter_id varchar(255) NOT NULL,
  reason varchar(30) NOT NULL CHECK (reason IN ('fraud', 'misleading', 'inappropriate', 'other')),
  details text NOT NULL CHECK (char_length(details) BETWEEN 10 AND 2000),
  status varchar(20) NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'resolved')),
  reviewed_by varchar(255),
  resolution varchar(20),
  reviewed_at timestamp,
  created_at timestamp NOT NULL DEFAULT now(),
  CONSTRAINT campaign_reports_reporter_unique UNIQUE (campaign_id, reporter_id)
);
CREATE INDEX IF NOT EXISTS campaign_reports_status_idx ON campaign_reports(status);
