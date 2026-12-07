import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLandingZoneOutput = {
  /** The ARN of the landing zone resource. */
  arn: string;
  /**
   * A unique identifier assigned to a CreateLandingZone operation. You can use this identifier as
   * an input of GetLandingZoneOperation to check the operation's status.
   */
  operationIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLandingZoneOutputSchema: Schema<CreateLandingZoneOutput> =
  s.object<CreateLandingZoneOutput>(
    {
      arn: s.string(),
      operationIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
