import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The landing zone operation type. Valid values: DELETE: The DeleteLandingZone operation. CREATE:
 * The CreateLandingZone operation. UPDATE: The UpdateLandingZone operation. RESET: The
 * ResetLandingZone operation.
 */
export const OperationTypeAwsControlTowerLandingZonesApi = {
  Delete: "DELETE",
  Create: "CREATE",
  Update: "UPDATE",
  Reset: "RESET",
} as const;
export type OperationTypeAwsControlTowerLandingZonesApi =
  | (typeof OperationTypeAwsControlTowerLandingZonesApi)[keyof typeof OperationTypeAwsControlTowerLandingZonesApi]
  | (string & {});

export const operationTypeAwsControlTowerLandingZonesApiSchema: EnumSchema<OperationTypeAwsControlTowerLandingZonesApi> =
  s.enumOf<OperationTypeAwsControlTowerLandingZonesApi>(OperationTypeAwsControlTowerLandingZonesApi);
