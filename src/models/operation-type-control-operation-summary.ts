import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of operation. */
export const OperationTypeControlOperationSummary = {
  EnableControl: "ENABLE_CONTROL",
  DisableControl: "DISABLE_CONTROL",
  UpdateEnabledControl: "UPDATE_ENABLED_CONTROL",
  ResetEnabledControl: "RESET_ENABLED_CONTROL",
} as const;
export type OperationTypeControlOperationSummary =
  | (typeof OperationTypeControlOperationSummary)[keyof typeof OperationTypeControlOperationSummary]
  | (string & {});

export const operationTypeControlOperationSummarySchema: EnumSchema<OperationTypeControlOperationSummary> =
  s.enumOf<OperationTypeControlOperationSummary>(OperationTypeControlOperationSummary);
