import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ControlOperationType = {
  EnableControl: "ENABLE_CONTROL",
  DisableControl: "DISABLE_CONTROL",
  UpdateEnabledControl: "UPDATE_ENABLED_CONTROL",
  ResetEnabledControl: "RESET_ENABLED_CONTROL",
} as const;
export type ControlOperationType =
  | (typeof ControlOperationType)[keyof typeof ControlOperationType]
  | (string & {});

export const controlOperationTypeSchema: EnumSchema<ControlOperationType> =
  s.enumOf<ControlOperationType>(ControlOperationType);
