import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { landingZoneDetailSchema, type LandingZoneDetail } from "./landing-zone-detail.js";

export type GetLandingZoneOutput = {
  landingZone: LandingZoneDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLandingZoneOutputSchema: Schema<GetLandingZoneOutput> = s.object<GetLandingZoneOutput>(
  {
    landingZone: landingZoneDetailSchema,
  },
  { additionalProperties: s.json() },
);
