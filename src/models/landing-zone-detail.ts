import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  landingZoneDriftStatusSummarySchema,
  type LandingZoneDriftStatusSummary,
} from "./landing-zone-drift-status-summary.js";
import { remediationTypeSchema, type RemediationType } from "./remediation-type.js";
import { statusLandingZoneDetailSchema, type StatusLandingZoneDetail } from "./status-landing-zone-detail.js";

export type LandingZoneDetail = {
  /** The landing zone's current deployed version. */
  version: string;
  /**
   * The types of remediation actions configured for the landing zone, such as automatic drift
   * correction or compliance enforcement.
   */
  remediationTypes?: RemediationType[];
  /** The ARN of the landing zone. */
  arn?: string;
  /** The landing zone deployment status. One of ACTIVE, PROCESSING, FAILED. */
  status?: StatusLandingZoneDetail;
  /** The latest available version of the landing zone. */
  latestAvailableVersion?: string;
  driftStatus?: LandingZoneDriftStatusSummary;
  /** The landing zone manifest JSON text file that specifies the landing zone configurations. */
  manifest: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const landingZoneDetailSchema: Schema<LandingZoneDetail> = s.object<LandingZoneDetail>(
  {
    version: s.string(),
    remediationTypes: s.optional(s.array(s.lazy(() => remediationTypeSchema))),
    arn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusLandingZoneDetailSchema)),
    latestAvailableVersion: s.optional(s.string()),
    driftStatus: s.optional(s.lazy(() => landingZoneDriftStatusSummarySchema)),
    manifest: s.record(s.string(), s.unknown()),
  },
  { additionalProperties: s.json() },
);
