import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLandingzoneRequest = {
  /** The unique identifier of the landing zone. */
  landingZoneIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLandingzoneRequestSchema: Schema<DeleteLandingzoneRequest> =
  s.object<DeleteLandingzoneRequest>(
    {
      landingZoneIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
