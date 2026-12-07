-- Apply before deploying code that reads blocks.contact_email.
-- Existing accounts have no reliable e-mail in the old application and need
-- an independently verified recovery process; do not infer addresses from handles.
ALTER TABLE blocks ADD COLUMN IF NOT EXISTS contact_email varchar(254);
