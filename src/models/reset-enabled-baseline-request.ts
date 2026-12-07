import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResetEnabledBaselineRequest = {
  /** Specifies the ID of the EnabledBaseline resource to be re-enabled, in ARN format. */
  enabledBaselineIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetEnabledBaselineRequestSchema: Schema<ResetEnabledBaselineRequest> =
  s.object<ResetEnabledBaselineRequest>(
    {
      enabledBaselineIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
