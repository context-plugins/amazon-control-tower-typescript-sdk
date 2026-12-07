import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { driftStatusSummarySchema, type DriftStatusSummary } from "./drift-status-summary.js";
import {
  enabledControlParameterSummarySchema,
  type EnabledControlParameterSummary,
} from "./enabled-control-parameter-summary.js";
import { enablementStatusSummarySchema, type EnablementStatusSummary } from "./enablement-status-summary.js";
import { regionSchema, type Region } from "./region.js";

export type EnabledControlDetails = {
  /** The ARN of the enabled control. */
  arn?: string;
  /**
   * The control identifier of the enabled control. For information on how to find the
   * controlIdentifier, see the overview page.
   */
  controlIdentifier?: string;
  /**
   * The ARN of the organizational unit. For information on how to find the targetIdentifier, see
   * the overview page.
   */
  targetIdentifier?: string;
  statusSummary?: EnablementStatusSummary;
  driftStatusSummary?: DriftStatusSummary;
  /**
   * The ARN of the parent enabled control from which this control inherits its configuration, if
   * applicable.
   */
  parentIdentifier?: string;
  /** Target Amazon Web Services Regions for the enabled control. */
  targetRegions?: Region[];
  /** Array of EnabledControlParameter objects. */
  parameters?: EnabledControlParameterSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledControlDetailsSchema: Schema<EnabledControlDetails> = s.object<EnabledControlDetails>(
  {
    arn: s.optional(s.string()),
    controlIdentifier: s.optional(s.string()),
    targetIdentifier: s.optional(s.string()),
    statusSummary: s.optional(s.lazy(() => enablementStatusSummarySchema)),
    driftStatusSummary: s.optional(s.lazy(() => driftStatusSummarySchema)),
    parentIdentifier: s.optional(s.string()),
    targetRegions: s.optional(s.array(s.lazy(() => regionSchema))),
    parameters: s.optional(s.array(s.lazy(() => enabledControlParameterSummarySchema))),
  },
  { additionalProperties: s.json() },
);
