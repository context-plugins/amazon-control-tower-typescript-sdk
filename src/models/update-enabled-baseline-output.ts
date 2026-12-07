import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateEnabledBaselineOutput = {
  /**
   * The ID (in UUID format) of the asynchronous UpdateEnabledBaseline operation. This
   * operationIdentifier is used to track status through calls to the GetBaselineOperation API.
   */
  operationIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnabledBaselineOutputSchema: Schema<UpdateEnabledBaselineOutput> =
  s.object<UpdateEnabledBaselineOutput>(
    {
      operationIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
