-- Native range exclusion: concurrent requests cannot reserve the same pixels.
-- Zero-area free profiles remain outside the map. Suspended blocks release it.
-- Apply with scripts/apply-checkout-migration.mjs (one atomic statement).
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'blocks'::regclass AND conname = 'blocks_map_geometry_check') THEN
    ALTER TABLE blocks ADD CONSTRAINT blocks_map_geometry_check CHECK (
      (pixel_count = 0 AND pixel_width = 0 AND pixel_height = 0)
      OR (pixel_count > 0 AND pixel_width > 0 AND pixel_height > 0
        AND pixel_x >= 0 AND pixel_y >= 0
        AND pixel_x + pixel_width <= 1000 AND pixel_y + pixel_height <= 1000
        AND pixel_count = pixel_width * pixel_height)
    );
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conrelid = 'blocks'::regclass AND conname = 'blocks_map_area_exclusion') THEN
    ALTER TABLE blocks ADD CONSTRAINT blocks_map_area_exclusion
      EXCLUDE USING gist (
        int4range(pixel_x, pixel_x + pixel_width, '[)') WITH &&,
        int4range(pixel_y, pixel_y + pixel_height, '[)') WITH &&
      ) WHERE (status <> 'suspended' AND pixel_count > 0);
  END IF;
  ALTER TABLE payments ADD COLUMN IF NOT EXISTS welcome_email_sent_at timestamp;
END $$;
