import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DriftStatusEnabledControlFilter = {
  Drifted: "DRIFTED",
  InSync: "IN_SYNC",
  NotChecking: "NOT_CHECKING",
  Unknown: "UNKNOWN",
} as const;
export type DriftStatusEnabledControlFilter =
  | (typeof DriftStatusEnabledControlFilter)[keyof typeof DriftStatusEnabledControlFilter]
  | (string & {});

export const driftStatusEnabledControlFilterSchema: EnumSchema<DriftStatusEnabledControlFilter> =
  s.enumOf<DriftStatusEnabledControlFilter>(DriftStatusEnabledControlFilter);
