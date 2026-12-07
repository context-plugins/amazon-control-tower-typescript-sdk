import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { landingZoneSummarySchema, type LandingZoneSummary } from "./landing-zone-summary.js";

export type ListLandingZonesOutput = {
  /** The ARN of the landing zone. */
  landingZones: LandingZoneSummary[];
  /**
   * Retrieves the next page of results. If the string is empty, the response is the end of the
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLandingZonesOutputSchema: Schema<ListLandingZonesOutput> = s.object<ListLandingZonesOutput>(
  {
    landingZones: s.array(s.lazy(() => landingZoneSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
