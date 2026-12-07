import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusEnabledControlFilter = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  UnderChange: "UNDER_CHANGE",
} as const;
export type StatusEnabledControlFilter =
  | (typeof StatusEnabledControlFilter)[keyof typeof StatusEnabledControlFilter]
  | (string & {});

export const statusEnabledControlFilterSchema: EnumSchema<StatusEnabledControlFilter> =
  s.enumOf<StatusEnabledControlFilter>(StatusEnabledControlFilter);
