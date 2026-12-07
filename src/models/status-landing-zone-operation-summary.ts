import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the landing zone operation. */
export const StatusLandingZoneOperationSummary = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
} as const;
export type StatusLandingZoneOperationSummary =
  | (typeof StatusLandingZoneOperationSummary)[keyof typeof StatusLandingZoneOperationSummary]
  | (string & {});

export const statusLandingZoneOperationSummarySchema: EnumSchema<StatusLandingZoneOperationSummary> =
  s.enumOf<StatusLandingZoneOperationSummary>(StatusLandingZoneOperationSummary);
