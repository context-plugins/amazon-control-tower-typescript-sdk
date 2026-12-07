import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operationTypeControlOperationSummarySchema,
  type OperationTypeControlOperationSummary,
} from "./operation-type-control-operation-summary.js";
import {
  statusControlOperationSummarySchema,
  type StatusControlOperationSummary,
} from "./status-control-operation-summary.js";

export type ControlOperationSummary = {
  /** The type of operation. */
  operationType?: OperationTypeControlOperationSummary;
  /** The time at which a control operation began. */
  startTime?: Date;
  /** The time at which the control operation was completed. */
  endTime?: Date;
  /** The status of the specified control operation. */
  status?: StatusControlOperationSummary;
  /** A speficic message displayed as part of the control status. */
  statusMessage?: string;
  /** The unique identifier of a control operation. */
  operationIdentifier?: string;
  /** The controlIdentifier of a control. */
  controlIdentifier?: string;
  /** The unique identifier of the target of a control operation. */
  targetIdentifier?: string;
  /** The controlIdentifier of an enabled control. */
  enabledControlIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlOperationSummarySchema: Schema<ControlOperationSummary> =
  s.object<ControlOperationSummary>(
    {
      operationType: s.optional(s.lazy(() => operationTypeControlOperationSummarySchema)),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusControlOperationSummarySchema)),
      statusMessage: s.optional(s.string()),
      operationIdentifier: s.optional(s.string()),
      controlIdentifier: s.optional(s.string()),
      targetIdentifier: s.optional(s.string()),
      enabledControlIdentifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
