import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enabledControlDetailsSchema, type EnabledControlDetails } from "./enabled-control-details.js";

export type GetEnabledControlOutput = {
  enabledControlDetails: EnabledControlDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnabledControlOutputSchema: Schema<GetEnabledControlOutput> =
  s.object<GetEnabledControlOutput>(
    {
      enabledControlDetails: enabledControlDetailsSchema,
    },
    { additionalProperties: s.json() },
  );
