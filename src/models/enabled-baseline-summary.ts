import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enabledBaselineDriftStatusSummarySchema,
  type EnabledBaselineDriftStatusSummary,
} from "./enabled-baseline-drift-status-summary.js";
import { enablementStatusSummarySchema, type EnablementStatusSummary } from "./enablement-status-summary.js";

export type EnabledBaselineSummary = {
  /** The ARN of the EnabledBaseline resource */
  arn: string;
  /** The specific baseline that is enabled as part of the EnabledBaseline resource. */
  baselineIdentifier: string;
  /** The enabled version of the baseline. */
  baselineVersion?: string;
  driftStatusSummary?: EnabledBaselineDriftStatusSummary;
  /** The target upon which the baseline is enabled. */
  targetIdentifier: string;
  /**
   * An ARN that represents an object returned by ListEnabledBaseline, to describe an enabled
   * baseline.
   */
  parentIdentifier?: string;
  statusSummary: EnablementStatusSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledBaselineSummarySchema: Schema<EnabledBaselineSummary> = s.object<EnabledBaselineSummary>(
  {
    arn: s.string(),
    baselineIdentifier: s.string(),
    baselineVersion: s.optional(s.string()),
    driftStatusSummary: s.optional(s.lazy(() => enabledBaselineDriftStatusSummarySchema)),
    targetIdentifier: s.string(),
    parentIdentifier: s.optional(s.string()),
    statusSummary: enablementStatusSummarySchema,
  },
  { additionalProperties: s.json() },
);
