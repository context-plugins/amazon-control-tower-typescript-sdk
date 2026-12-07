import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { driftStatusSchema, type DriftStatus } from "./drift-status.js";
import {
  enabledControlDriftTypesSchema,
  type EnabledControlDriftTypes,
} from "./enabled-control-drift-types.js";

export type DriftStatusSummary = {
  /**
   * The drift status of the enabled control. Valid values: DRIFTED: The enabledControl deployed in
   * this configuration doesn’t match the configuration that Amazon Web Services Control Tower
   * expected. IN_SYNC: The enabledControl deployed in this configuration matches the configuration
   * that Amazon Web Services Control Tower expected. NOT_CHECKING: Amazon Web Services Control
   * Tower does not check drift for this enabled control. Drift is not supported for the control
   * type. UNKNOWN: Amazon Web Services Control Tower is not able to check the drift status for the
   * enabled control.
   */
  driftStatus?: DriftStatus;
  types?: EnabledControlDriftTypes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const driftStatusSummarySchema: Schema<DriftStatusSummary> = s.object<DriftStatusSummary>(
  {
    driftStatus: s.optional(s.lazy(() => driftStatusSchema)),
    types: s.optional(s.lazy(() => enabledControlDriftTypesSchema)),
  },
  { additionalProperties: s.json() },
);
