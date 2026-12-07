import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableBaselineOutput = {
  /**
   * The ID (in UUID format) of the asynchronous EnableBaseline operation. This operationIdentifier
   * is used to track status through calls to the GetBaselineOperation API.
   */
  operationIdentifier: string;
  /** The ARN of the EnabledBaseline resource. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableBaselineOutputSchema: Schema<EnableBaselineOutput> = s.object<EnableBaselineOutput>(
  {
    operationIdentifier: s.string(),
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
