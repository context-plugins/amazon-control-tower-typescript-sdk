import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** One of ENABLE_CONTROL or DISABLE_CONTROL. */
export const OperationTypeAwsControlTowerControlsApi = {
  EnableControl: "ENABLE_CONTROL",
  DisableControl: "DISABLE_CONTROL",
  UpdateEnabledControl: "UPDATE_ENABLED_CONTROL",
  ResetEnabledControl: "RESET_ENABLED_CONTROL",
} as const;
export type OperationTypeAwsControlTowerControlsApi =
  | (typeof OperationTypeAwsControlTowerControlsApi)[keyof typeof OperationTypeAwsControlTowerControlsApi]
  | (string & {});

export const operationTypeAwsControlTowerControlsApiSchema: EnumSchema<OperationTypeAwsControlTowerControlsApi> =
  s.enumOf<OperationTypeAwsControlTowerControlsApi>(OperationTypeAwsControlTowerControlsApi);
