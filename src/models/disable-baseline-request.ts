import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableBaselineRequest = {
  /** Identifier of the EnabledBaseline resource to be deactivated, in ARN format. */
  enabledBaselineIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableBaselineRequestSchema: Schema<DisableBaselineRequest> = s.object<DisableBaselineRequest>(
  {
    enabledBaselineIdentifier: s.string(),
  },
  { additionalProperties: s.json() },
);
