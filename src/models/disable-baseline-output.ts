import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableBaselineOutput = {
  /**
   * The ID (in UUID format) of the asynchronous DisableBaseline operation. This operationIdentifier
   * is used to track status through calls to the GetBaselineOperation API.
   */
  operationIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableBaselineOutputSchema: Schema<DisableBaselineOutput> = s.object<DisableBaselineOutput>(
  {
    operationIdentifier: s.string(),
  },
  { additionalProperties: s.json() },
);
