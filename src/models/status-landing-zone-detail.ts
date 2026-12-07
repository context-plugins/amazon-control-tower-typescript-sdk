import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The landing zone deployment status. One of ACTIVE, PROCESSING, FAILED. */
export const StatusLandingZoneDetail = {
  Active: "ACTIVE",
  Processing: "PROCESSING",
  Failed: "FAILED",
} as const;
export type StatusLandingZoneDetail =
  | (typeof StatusLandingZoneDetail)[keyof typeof StatusLandingZoneDetail]
  | (string & {});

export const statusLandingZoneDetailSchema: EnumSchema<StatusLandingZoneDetail> =
  s.enumOf<StatusLandingZoneDetail>(StatusLandingZoneDetail);
