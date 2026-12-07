import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusLandingZoneDriftStatusSummarySchema,
  type StatusLandingZoneDriftStatusSummary,
} from "./status-landing-zone-drift-status-summary.js";

export type LandingZoneDriftStatusSummary = {
  /**
   * The drift status of the landing zone. Valid values: DRIFTED: The landing zone deployed in this
   * configuration does not match the configuration that Amazon Web Services Control Tower expected.
   * IN_SYNC: The landing zone deployed in this configuration matches the configuration that Amazon
   * Web Services Control Tower expected.
   */
  status?: StatusLandingZoneDriftStatusSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const landingZoneDriftStatusSummarySchema: Schema<LandingZoneDriftStatusSummary> =
  s.object<LandingZoneDriftStatusSummary>(
    {
      status: s.optional(s.lazy(() => statusLandingZoneDriftStatusSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
