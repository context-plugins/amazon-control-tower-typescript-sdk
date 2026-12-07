import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An enumerated type (enum) with possible values of ENABLE_BASELINE, DISABLE_BASELINE,
 * UPDATE_ENABLED_BASELINE, or RESET_ENABLED_BASELINE.
 */
export const OperationType = {
  EnableBaseline: "ENABLE_BASELINE",
  DisableBaseline: "DISABLE_BASELINE",
  UpdateEnabledBaseline: "UPDATE_ENABLED_BASELINE",
  ResetEnabledBaseline: "RESET_ENABLED_BASELINE",
} as const;
export type OperationType = (typeof OperationType)[keyof typeof OperationType] | (string & {});

export const operationTypeSchema: EnumSchema<OperationType> = s.enumOf<OperationType>(OperationType);
