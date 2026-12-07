import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of inheritance drift for the enabled control, indicating whether inheritance
 * configuration matches expectations.
 */
export const StatusEnabledControlInheritanceDrift = {
  Drifted: "DRIFTED",
  InSync: "IN_SYNC",
  NotChecking: "NOT_CHECKING",
  Unknown: "UNKNOWN",
} as const;
export type StatusEnabledControlInheritanceDrift =
  | (typeof StatusEnabledControlInheritanceDrift)[keyof typeof StatusEnabledControlInheritanceDrift]
  | (string & {});

export const statusEnabledControlInheritanceDriftSchema: EnumSchema<StatusEnabledControlInheritanceDrift> =
  s.enumOf<StatusEnabledControlInheritanceDrift>(StatusEnabledControlInheritanceDrift);
