import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLandingzoneOperationRequest = {
  /** A unique identifier assigned to a landing zone operation. */
  operationIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLandingzoneOperationRequestSchema: Schema<GetLandingzoneOperationRequest> =
  s.object<GetLandingzoneOperationRequest>(
    {
      operationIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
