import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResetLandingZoneOutput = {
  /**
   * A unique identifier assigned to a ResetLandingZone operation. You can use this identifier as an
   * input parameter of GetLandingZoneOperation to check the operation's status.
   */
  operationIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetLandingZoneOutputSchema: Schema<ResetLandingZoneOutput> = s.object<ResetLandingZoneOutput>(
  {
    operationIdentifier: s.string(),
  },
  { additionalProperties: s.json() },
);
