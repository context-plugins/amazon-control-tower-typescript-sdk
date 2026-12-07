import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResetEnabledControlRequest = {
  /** The ARN of the enabled control to be reset. */
  enabledControlIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetEnabledControlRequestSchema: Schema<ResetEnabledControlRequest> =
  s.object<ResetEnabledControlRequest>(
    {
      enabledControlIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
