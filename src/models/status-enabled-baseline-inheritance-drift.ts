import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The inheritance drift status for enabled baselines. */
export const StatusEnabledBaselineInheritanceDrift = {
  InSync: "IN_SYNC",
  Drifted: "DRIFTED",
} as const;
export type StatusEnabledBaselineInheritanceDrift =
  | (typeof StatusEnabledBaselineInheritanceDrift)[keyof typeof StatusEnabledBaselineInheritanceDrift]
  | (string & {});

export const statusEnabledBaselineInheritanceDriftSchema: EnumSchema<StatusEnabledBaselineInheritanceDrift> =
  s.enumOf<StatusEnabledBaselineInheritanceDrift>(StatusEnabledBaselineInheritanceDrift);
