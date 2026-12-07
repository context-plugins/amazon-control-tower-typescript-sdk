import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LandingZoneSummary = {
  /** The ARN of the landing zone. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const landingZoneSummarySchema: Schema<LandingZoneSummary> = s.object<LandingZoneSummary>(
  {
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
