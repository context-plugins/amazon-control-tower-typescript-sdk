import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the specified control operation. */
export const StatusControlOperationSummary = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
} as const;
export type StatusControlOperationSummary =
  | (typeof StatusControlOperationSummary)[keyof typeof StatusControlOperationSummary]
  | (string & {});

export const statusControlOperationSummarySchema: EnumSchema<StatusControlOperationSummary> =
  s.enumOf<StatusControlOperationSummary>(StatusControlOperationSummary);
