CREATE TABLE IF NOT EXISTS campaign_deliverables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES campaign_applications(id) ON DELETE CASCADE,
  title varchar(120) NOT NULL,
  url text NOT NULL,
  notes text NOT NULL,
  status varchar(20) NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'changes', 'approved')),
  review_notes text,
  reviewed_at timestamp,
  created_at timestamp NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS campaign_deliverables_application_idx ON campaign_deliverables(application_id, created_at);
