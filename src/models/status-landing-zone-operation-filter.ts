import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusLandingZoneOperationFilter = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
} as const;
export type StatusLandingZoneOperationFilter =
  | (typeof StatusLandingZoneOperationFilter)[keyof typeof StatusLandingZoneOperationFilter]
  | (string & {});

export const statusLandingZoneOperationFilterSchema: EnumSchema<StatusLandingZoneOperationFilter> =
  s.enumOf<StatusLandingZoneOperationFilter>(StatusLandingZoneOperationFilter);
