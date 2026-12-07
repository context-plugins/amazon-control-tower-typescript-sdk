import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ResourceDriftStatus = {
  Drifted: "DRIFTED",
  InSync: "IN_SYNC",
  NotChecking: "NOT_CHECKING",
  Unknown: "UNKNOWN",
} as const;
export type ResourceDriftStatus =
  | (typeof ResourceDriftStatus)[keyof typeof ResourceDriftStatus]
  | (string & {});

export const resourceDriftStatusSchema: EnumSchema<ResourceDriftStatus> =
  s.enumOf<ResourceDriftStatus>(ResourceDriftStatus);
