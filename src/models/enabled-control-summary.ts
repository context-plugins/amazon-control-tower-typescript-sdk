import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { driftStatusSummarySchema, type DriftStatusSummary } from "./drift-status-summary.js";
import { enablementStatusSummarySchema, type EnablementStatusSummary } from "./enablement-status-summary.js";

export type EnabledControlSummary = {
  /** The ARN of the enabled control. */
  arn?: string;
  /** The controlIdentifier of the enabled control. */
  controlIdentifier?: string;
  /** The ARN of the organizational unit. */
  targetIdentifier?: string;
  statusSummary?: EnablementStatusSummary;
  driftStatusSummary?: DriftStatusSummary;
  /**
   * The ARN of the parent enabled control from which this control inherits its configuration, if
   * applicable.
   */
  parentIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledControlSummarySchema: Schema<EnabledControlSummary> = s.object<EnabledControlSummary>(
  {
    arn: s.optional(s.string()),
    controlIdentifier: s.optional(s.string()),
    targetIdentifier: s.optional(s.string()),
    statusSummary: s.optional(s.lazy(() => enablementStatusSummarySchema)),
    driftStatusSummary: s.optional(s.lazy(() => driftStatusSummarySchema)),
    parentIdentifier: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
