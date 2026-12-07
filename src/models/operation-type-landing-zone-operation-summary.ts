import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the landing zone operation. */
export const OperationTypeLandingZoneOperationSummary = {
  Delete: "DELETE",
  Create: "CREATE",
  Update: "UPDATE",
  Reset: "RESET",
} as const;
export type OperationTypeLandingZoneOperationSummary =
  | (typeof OperationTypeLandingZoneOperationSummary)[keyof typeof OperationTypeLandingZoneOperationSummary]
  | (string & {});

export const operationTypeLandingZoneOperationSummarySchema: EnumSchema<OperationTypeLandingZoneOperationSummary> =
  s.enumOf<OperationTypeLandingZoneOperationSummary>(OperationTypeLandingZoneOperationSummary);
