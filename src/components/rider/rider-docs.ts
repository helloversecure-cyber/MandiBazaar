import type { RIDER_DOC_FIELDS } from "@/lib/validators/signup-forms";

/** Labels and camera hints for the rider document uploads (sign-up and re-apply). */
export const RIDER_DOC_UI: Record<
  (typeof RIDER_DOC_FIELDS)[number][0],
  { label: string; kind: "profile" | "business"; capture?: "user"; hint?: string }
> = {
  photoUrl: {
    label: "Rider photo (selfie)",
    kind: "profile",
    capture: "user",
    hint: "Camera opens for a live selfie · optimized to ≤1MB",
  },
  cnicUrl: { label: "CNIC front", kind: "business" },
  cnicBackUrl: { label: "CNIC back", kind: "business" },
  licenseUrl: { label: "Driving licence photo", kind: "business" },
  bikeUrl: { label: "Bike / vehicle photo", kind: "business" },
  bikeCardUrl: { label: "Bike card (registration / RC)", kind: "business" },
};
