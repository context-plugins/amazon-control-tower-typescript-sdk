import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operationTypeAwsControlTowerLandingZonesApiSchema,
  type OperationTypeAwsControlTowerLandingZonesApi,
} from "./operation-type-aws-control-tower-landing-zones-api.js";
import {
  statusAwsControlTowerLandingZonesApiSchema,
  type StatusAwsControlTowerLandingZonesApi,
} from "./status-aws-control-tower-landing-zones-api.js";

export type LandingZoneOperationDetail = {
  /**
   * The landing zone operation type. Valid values: DELETE: The DeleteLandingZone operation. CREATE:
   * The CreateLandingZone operation. UPDATE: The UpdateLandingZone operation. RESET: The
   * ResetLandingZone operation.
   */
  operationType?: OperationTypeAwsControlTowerLandingZonesApi;
  /** The operationIdentifier of the landing zone operation. */
  operationIdentifier?: string;
  /**
   * Valid values: SUCCEEDED: The landing zone operation succeeded. IN_PROGRESS: The landing zone
   * operation is in progress. FAILED: The landing zone operation failed.
   */
  status?: StatusAwsControlTowerLandingZonesApi;
  /** The landing zone operation start time. */
  startTime?: Date;
  /** The landing zone operation end time. */
  endTime?: Date;
  /**
   * If the operation result is FAILED, this string contains a message explaining why the operation
   * failed.
   */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const landingZoneOperationDetailSchema: Schema<LandingZoneOperationDetail> =
  s.object<LandingZoneOperationDetail>(
    {
      operationType: s.optional(s.lazy(() => operationTypeAwsControlTowerLandingZonesApiSchema)),
      operationIdentifier: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsControlTowerLandingZonesApiSchema)),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      statusMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
