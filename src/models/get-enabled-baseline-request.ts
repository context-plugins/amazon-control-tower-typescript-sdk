import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetEnabledBaselineRequest = {
  /** Identifier of the EnabledBaseline resource to be retrieved, in ARN format. */
  enabledBaselineIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnabledBaselineRequestSchema: Schema<GetEnabledBaselineRequest> =
  s.object<GetEnabledBaselineRequest>(
    {
      enabledBaselineIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
