import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The deployment status of the enabled resource. Valid values: SUCCEEDED: The EnabledControl or
 * EnabledBaseline configuration was deployed successfully. UNDER_CHANGE: The EnabledControl or
 * EnabledBaseline configuration is changing. FAILED: The EnabledControl or EnabledBaseline
 * configuration failed to deploy.
 */
export const StatusEnablementStatusSummary = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  UnderChange: "UNDER_CHANGE",
} as const;
export type StatusEnablementStatusSummary =
  | (typeof StatusEnablementStatusSummary)[keyof typeof StatusEnablementStatusSummary]
  | (string & {});

export const statusEnablementStatusSummarySchema: EnumSchema<StatusEnablementStatusSummary> =
  s.enumOf<StatusEnablementStatusSummary>(StatusEnablementStatusSummary);
