import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enabledBaselineDriftStatusSummarySchema,
  type EnabledBaselineDriftStatusSummary,
} from "./enabled-baseline-drift-status-summary.js";
import {
  enabledBaselineParameterSummarySchema,
  type EnabledBaselineParameterSummary,
} from "./enabled-baseline-parameter-summary.js";
import { enablementStatusSummarySchema, type EnablementStatusSummary } from "./enablement-status-summary.js";

export type EnabledBaselineDetails = {
  /** The ARN of the EnabledBaseline resource. */
  arn: string;
  /** The specific Baseline enabled as part of the EnabledBaseline resource. */
  baselineIdentifier: string;
  /** The enabled version of the Baseline. */
  baselineVersion?: string;
  driftStatusSummary?: EnabledBaselineDriftStatusSummary;
  /** The target on which to enable the Baseline. */
  targetIdentifier: string;
  /**
   * An ARN that represents the parent EnabledBaseline at the Organizational Unit (OU) level, from
   * which the child EnabledBaseline inherits its configuration. The value is returned by
   * GetEnabledBaseline.
   */
  parentIdentifier?: string;
  statusSummary: EnablementStatusSummary;
  /** Shows the parameters that are applied when enabling this Baseline. */
  parameters?: EnabledBaselineParameterSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledBaselineDetailsSchema: Schema<EnabledBaselineDetails> = s.object<EnabledBaselineDetails>(
  {
    arn: s.string(),
    baselineIdentifier: s.string(),
    baselineVersion: s.optional(s.string()),
    driftStatusSummary: s.optional(s.lazy(() => enabledBaselineDriftStatusSummarySchema)),
    targetIdentifier: s.string(),
    parentIdentifier: s.optional(s.string()),
    statusSummary: enablementStatusSummarySchema,
    parameters: s.optional(s.array(s.lazy(() => enabledBaselineParameterSummarySchema))),
  },
  { additionalProperties: s.json() },
);
