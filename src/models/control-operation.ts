import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operationTypeAwsControlTowerControlsApiSchema,
  type OperationTypeAwsControlTowerControlsApi,
} from "./operation-type-aws-control-tower-controls-api.js";
import {
  statusAwsControlTowerControlsApiSchema,
  type StatusAwsControlTowerControlsApi,
} from "./status-aws-control-tower-controls-api.js";

export type ControlOperation = {
  /** One of ENABLE_CONTROL or DISABLE_CONTROL. */
  operationType?: OperationTypeAwsControlTowerControlsApi;
  /** The time that the operation began. */
  startTime?: Date;
  /** The time that the operation finished. */
  endTime?: Date;
  /** One of IN_PROGRESS, SUCEEDED, or FAILED. */
  status?: StatusAwsControlTowerControlsApi;
  /**
   * If the operation result is FAILED, this string contains a message explaining why the operation
   * failed.
   */
  statusMessage?: string;
  /** The identifier of the specified operation. */
  operationIdentifier?: string;
  /** The controlIdentifier of the control for the operation. */
  controlIdentifier?: string;
  /** The target upon which the control operation is working. */
  targetIdentifier?: string;
  /** The controlIdentifier of the enabled control. */
  enabledControlIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlOperationSchema: Schema<ControlOperation> = s.object<ControlOperation>(
  {
    operationType: s.optional(s.lazy(() => operationTypeAwsControlTowerControlsApiSchema)),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusAwsControlTowerControlsApiSchema)),
    statusMessage: s.optional(s.string()),
    operationIdentifier: s.optional(s.string()),
    controlIdentifier: s.optional(s.string()),
    targetIdentifier: s.optional(s.string()),
    enabledControlIdentifier: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
