import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusEnablementStatusSummarySchema,
  type StatusEnablementStatusSummary,
} from "./status-enablement-status-summary.js";

export type EnablementStatusSummary = {
  /**
   * The deployment status of the enabled resource. Valid values: SUCCEEDED: The EnabledControl or
   * EnabledBaseline configuration was deployed successfully. UNDER_CHANGE: The EnabledControl or
   * EnabledBaseline configuration is changing. FAILED: The EnabledControl or EnabledBaseline
   * configuration failed to deploy.
   */
  status?: StatusEnablementStatusSummary;
  /** The last operation identifier for the enabled resource. */
  lastOperationIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enablementStatusSummarySchema: Schema<EnablementStatusSummary> =
  s.object<EnablementStatusSummary>(
    {
      status: s.optional(s.lazy(() => statusEnablementStatusSummarySchema)),
      lastOperationIdentifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
