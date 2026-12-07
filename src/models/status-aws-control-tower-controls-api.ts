import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** One of IN_PROGRESS, SUCEEDED, or FAILED. */
export const StatusAwsControlTowerControlsApi = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
} as const;
export type StatusAwsControlTowerControlsApi =
  | (typeof StatusAwsControlTowerControlsApi)[keyof typeof StatusAwsControlTowerControlsApi]
  | (string & {});

export const statusAwsControlTowerControlsApiSchema: EnumSchema<StatusAwsControlTowerControlsApi> =
  s.enumOf<StatusAwsControlTowerControlsApi>(StatusAwsControlTowerControlsApi);
