import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableControlOutput = {
  /**
   * The ID of the asynchronous operation, which is used to track status. The operation is available
   * for 90 days.
   */
  operationIdentifier: string;
  /** The ARN of the EnabledControl resource. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableControlOutputSchema: Schema<EnableControlOutput> = s.object<EnableControlOutput>(
  {
    operationIdentifier: s.string(),
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
