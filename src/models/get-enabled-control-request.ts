import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetEnabledControlRequest = {
  /** The controlIdentifier of the enabled control. */
  enabledControlIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnabledControlRequestSchema: Schema<GetEnabledControlRequest> =
  s.object<GetEnabledControlRequest>(
    {
      enabledControlIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
