import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLandingZoneOutput = {
  /**
   * &gt;A unique identifier assigned to a DeleteLandingZone operation. You can use this identifier
   * as an input parameter of GetLandingZoneOperation to check the operation's status.
   */
  operationIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLandingZoneOutputSchema: Schema<DeleteLandingZoneOutput> =
  s.object<DeleteLandingZoneOutput>(
    {
      operationIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
