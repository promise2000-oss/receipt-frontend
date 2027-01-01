-- Rebrand the default platform watermark from VisionaryGene to Folio.
-- Preserve tenant-specific watermark text; only migrate the previous platform default.
UPDATE "businesses"
SET "watermark_text" = 'FOLIO'
WHERE "watermark_text" = 'VISIONARYGENE';

ALTER TABLE "businesses"
ALTER COLUMN "watermark_text" SET DEFAULT 'FOLIO';

-- Use Folio's neutral emerald accent for newly created organizations.
ALTER TABLE "businesses"
ALTER COLUMN "brand_accent" SET DEFAULT '#087F5B';
