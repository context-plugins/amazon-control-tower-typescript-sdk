import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The drift status of the enabled control. Valid values: DRIFTED: The enabledControl deployed in
 * this configuration doesn’t match the configuration that Amazon Web Services Control Tower
 * expected. IN_SYNC: The enabledControl deployed in this configuration matches the configuration
 * that Amazon Web Services Control Tower expected. NOT_CHECKING: Amazon Web Services Control Tower
 * does not check drift for this enabled control. Drift is not supported for the control type.
 * UNKNOWN: Amazon Web Services Control Tower is not able to check the drift status for the enabled
 * control.
 */
export const DriftStatus = {
  Drifted: "DRIFTED",
  InSync: "IN_SYNC",
  NotChecking: "NOT_CHECKING",
  Unknown: "UNKNOWN",
} as const;
export type DriftStatus = (typeof DriftStatus)[keyof typeof DriftStatus] | (string & {});

export const driftStatusSchema: EnumSchema<DriftStatus> = s.enumOf<DriftStatus>(DriftStatus);
