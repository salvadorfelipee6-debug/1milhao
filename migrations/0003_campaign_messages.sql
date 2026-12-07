CREATE TABLE IF NOT EXISTS campaign_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES campaign_applications(id) ON DELETE CASCADE,
  sender_id varchar(255) NOT NULL,
  sender_role varchar(20) NOT NULL CHECK (sender_role IN ('brand', 'creator')),
  body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 3000),
  created_at timestamp NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS campaign_messages_application_idx ON campaign_messages(application_id, created_at);
