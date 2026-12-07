import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLandingzoneRequest = {
  /** The unique identifier of the landing zone. */
  landingZoneIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLandingzoneRequestSchema: Schema<GetLandingzoneRequest> = s.object<GetLandingzoneRequest>(
  {
    landingZoneIdentifier: s.string(),
  },
  { additionalProperties: s.json() },
);
