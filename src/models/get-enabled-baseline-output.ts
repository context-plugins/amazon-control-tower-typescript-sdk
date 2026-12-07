import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enabledBaselineDetailsSchema, type EnabledBaselineDetails } from "./enabled-baseline-details.js";

export type GetEnabledBaselineOutput = {
  enabledBaselineDetails?: EnabledBaselineDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnabledBaselineOutputSchema: Schema<GetEnabledBaselineOutput> =
  s.object<GetEnabledBaselineOutput>(
    {
      enabledBaselineDetails: s.optional(s.lazy(() => enabledBaselineDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
