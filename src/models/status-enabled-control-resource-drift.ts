import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of resource drift for the enabled control, indicating whether the underlying resources
 * match the expected configuration.
 */
export const StatusEnabledControlResourceDrift = {
  Drifted: "DRIFTED",
  InSync: "IN_SYNC",
  NotChecking: "NOT_CHECKING",
  Unknown: "UNKNOWN",
} as const;
export type StatusEnabledControlResourceDrift =
  | (typeof StatusEnabledControlResourceDrift)[keyof typeof StatusEnabledControlResourceDrift]
  | (string & {});

export const statusEnabledControlResourceDriftSchema: EnumSchema<StatusEnabledControlResourceDrift> =
  s.enumOf<StatusEnabledControlResourceDrift>(StatusEnabledControlResourceDrift);
