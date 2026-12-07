-- Eventos agregáveis sem dados de perfil, URLs ou identificadores de visitantes.
CREATE TABLE IF NOT EXISTS funnel_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type varchar(40) NOT NULL,
  source varchar(20) NOT NULL,
  created_at timestamp NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS funnel_events_date_idx ON funnel_events (created_at);
