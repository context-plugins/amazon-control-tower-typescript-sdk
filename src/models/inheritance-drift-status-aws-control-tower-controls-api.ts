import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InheritanceDriftStatusAwsControlTowerControlsApi = {
  Drifted: "DRIFTED",
  InSync: "IN_SYNC",
  NotChecking: "NOT_CHECKING",
  Unknown: "UNKNOWN",
} as const;
export type InheritanceDriftStatusAwsControlTowerControlsApi =
  | (typeof InheritanceDriftStatusAwsControlTowerControlsApi)[keyof typeof InheritanceDriftStatusAwsControlTowerControlsApi]
  | (string & {});

export const inheritanceDriftStatusAwsControlTowerControlsApiSchema: EnumSchema<InheritanceDriftStatusAwsControlTowerControlsApi> =
  s.enumOf<InheritanceDriftStatusAwsControlTowerControlsApi>(
    InheritanceDriftStatusAwsControlTowerControlsApi,
  );
