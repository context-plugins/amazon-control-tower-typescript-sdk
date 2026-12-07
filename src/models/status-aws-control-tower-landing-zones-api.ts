import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Valid values: SUCCEEDED: The landing zone operation succeeded. IN_PROGRESS: The landing zone
 * operation is in progress. FAILED: The landing zone operation failed.
 */
export const StatusAwsControlTowerLandingZonesApi = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
} as const;
export type StatusAwsControlTowerLandingZonesApi =
  | (typeof StatusAwsControlTowerLandingZonesApi)[keyof typeof StatusAwsControlTowerLandingZonesApi]
  | (string & {});

export const statusAwsControlTowerLandingZonesApiSchema: EnumSchema<StatusAwsControlTowerLandingZonesApi> =
  s.enumOf<StatusAwsControlTowerLandingZonesApi>(StatusAwsControlTowerLandingZonesApi);
