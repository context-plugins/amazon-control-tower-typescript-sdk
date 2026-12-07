import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enabledBaselineParameterSchema,
  type EnabledBaselineParameter,
} from "./enabled-baseline-parameter.js";

export type UpdateEnabledBaselineRequest = {
  /** Specifies the new Baseline version, to which the EnabledBaseline should be updated. */
  baselineVersion: string;
  /** Parameters to apply when making an update. */
  parameters?: EnabledBaselineParameter[];
  /** Specifies the EnabledBaseline resource to be updated. */
  enabledBaselineIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnabledBaselineRequestSchema: Schema<UpdateEnabledBaselineRequest> =
  s.object<UpdateEnabledBaselineRequest>(
    {
      baselineVersion: s.string(),
      parameters: s.optional(s.array(s.lazy(() => enabledBaselineParameterSchema))),
      enabledBaselineIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
