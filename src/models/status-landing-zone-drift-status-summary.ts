import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The drift status of the landing zone. Valid values: DRIFTED: The landing zone deployed in this
 * configuration does not match the configuration that Amazon Web Services Control Tower expected.
 * IN_SYNC: The landing zone deployed in this configuration matches the configuration that Amazon
 * Web Services Control Tower expected.
 */
export const StatusLandingZoneDriftStatusSummary = {
  Drifted: "DRIFTED",
  InSync: "IN_SYNC",
} as const;
export type StatusLandingZoneDriftStatusSummary =
  | (typeof StatusLandingZoneDriftStatusSummary)[keyof typeof StatusLandingZoneDriftStatusSummary]
  | (string & {});

export const statusLandingZoneDriftStatusSummarySchema: EnumSchema<StatusLandingZoneDriftStatusSummary> =
  s.enumOf<StatusLandingZoneDriftStatusSummary>(StatusLandingZoneDriftStatusSummary);
