-- Rider home address from the application (additive, nullable: existing riders keep working).
ALTER TABLE "Rider" ADD COLUMN "addressLine" TEXT;
ALTER TABLE "Rider" ADD COLUMN "area" TEXT;
ALTER TABLE "Rider" ADD COLUMN "homeLatitude" DOUBLE PRECISION;
ALTER TABLE "Rider" ADD COLUMN "homeLongitude" DOUBLE PRECISION;
