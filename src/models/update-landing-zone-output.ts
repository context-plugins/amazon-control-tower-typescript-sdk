import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateLandingZoneOutput = {
  /**
   * A unique identifier assigned to a UpdateLandingZone operation. You can use this identifier as
   * an input of GetLandingZoneOperation to check the operation's status.
   */
  operationIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLandingZoneOutputSchema: Schema<UpdateLandingZoneOutput> =
  s.object<UpdateLandingZoneOutput>(
    {
      operationIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
