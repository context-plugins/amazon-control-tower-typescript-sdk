import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusEnabledBaselineFilter = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  UnderChange: "UNDER_CHANGE",
} as const;
export type StatusEnabledBaselineFilter =
  | (typeof StatusEnabledBaselineFilter)[keyof typeof StatusEnabledBaselineFilter]
  | (string & {});

export const statusEnabledBaselineFilterSchema: EnumSchema<StatusEnabledBaselineFilter> =
  s.enumOf<StatusEnabledBaselineFilter>(StatusEnabledBaselineFilter);
