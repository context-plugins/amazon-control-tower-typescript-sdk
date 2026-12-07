import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateEnabledControlOutput = {
  /** The operation identifier for this UpdateEnabledControl operation. */
  operationIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnabledControlOutputSchema: Schema<UpdateEnabledControlOutput> =
  s.object<UpdateEnabledControlOutput>(
    {
      operationIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
