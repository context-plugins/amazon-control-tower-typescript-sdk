import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableControlOutput = {
  /**
   * The ID of the asynchronous operation, which is used to track status. The operation is available
   * for 90 days.
   */
  operationIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableControlOutputSchema: Schema<DisableControlOutput> = s.object<DisableControlOutput>(
  {
    operationIdentifier: s.string(),
  },
  { additionalProperties: s.json() },
);
