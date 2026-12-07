import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operationTypeLandingZoneOperationSummarySchema,
  type OperationTypeLandingZoneOperationSummary,
} from "./operation-type-landing-zone-operation-summary.js";
import {
  statusLandingZoneOperationSummarySchema,
  type StatusLandingZoneOperationSummary,
} from "./status-landing-zone-operation-summary.js";

export type LandingZoneOperationSummary = {
  /** The type of the landing zone operation. */
  operationType?: OperationTypeLandingZoneOperationSummary;
  /** The operationIdentifier of the landing zone operation. */
  operationIdentifier?: string;
  /** The status of the landing zone operation. */
  status?: StatusLandingZoneOperationSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const landingZoneOperationSummarySchema: Schema<LandingZoneOperationSummary> =
  s.object<LandingZoneOperationSummary>(
    {
      operationType: s.optional(s.lazy(() => operationTypeLandingZoneOperationSummarySchema)),
      operationIdentifier: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusLandingZoneOperationSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
