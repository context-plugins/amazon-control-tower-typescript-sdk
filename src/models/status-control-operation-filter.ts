import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusControlOperationFilter = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
} as const;
export type StatusControlOperationFilter =
  | (typeof StatusControlOperationFilter)[keyof typeof StatusControlOperationFilter]
  | (string & {});

export const statusControlOperationFilterSchema: EnumSchema<StatusControlOperationFilter> =
  s.enumOf<StatusControlOperationFilter>(StatusControlOperationFilter);
