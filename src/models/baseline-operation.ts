import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationTypeSchema, type OperationType } from "./operation-type.js";
import { statusSchema, type Status } from "./status.js";

export type BaselineOperation = {
  /** The identifier of the specified operation. */
  operationIdentifier?: string;
  /**
   * An enumerated type (enum) with possible values of ENABLE_BASELINE, DISABLE_BASELINE,
   * UPDATE_ENABLED_BASELINE, or RESET_ENABLED_BASELINE.
   */
  operationType?: OperationType;
  /** An enumerated type (enum) with possible values of SUCCEEDED, FAILED, or IN_PROGRESS. */
  status?: Status;
  /** The start time of the operation, in ISO 8601 format. */
  startTime?: Date;
  /** The end time of the operation (if applicable), in ISO 8601 format. */
  endTime?: Date;
  /** A status message that gives more information about the operation's status, if applicable. */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const baselineOperationSchema: Schema<BaselineOperation> = s.object<BaselineOperation>(
  {
    operationIdentifier: s.optional(s.string()),
    operationType: s.optional(s.lazy(() => operationTypeSchema)),
    status: s.optional(s.lazy(() => statusSchema)),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    statusMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
