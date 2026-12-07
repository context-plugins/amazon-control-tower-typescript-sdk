import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBaselineOperationRequest = {
  /** The operation ID returned from mutating asynchronous APIs (Enable, Disable, Update, Reset). */
  operationIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBaselineOperationRequestSchema: Schema<GetBaselineOperationRequest> =
  s.object<GetBaselineOperationRequest>(
    {
      operationIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
