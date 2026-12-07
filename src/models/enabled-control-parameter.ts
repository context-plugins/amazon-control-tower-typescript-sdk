import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnabledControlParameter = {
  /** The key of a key/value pair. */
  key: string;
  /** The value of a key/value pair. */
  value: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledControlParameterSchema: Schema<EnabledControlParameter> =
  s.object<EnabledControlParameter>(
    {
      key: s.string(),
      value: s.record(s.string(), s.unknown()),
    },
    { additionalProperties: s.json() },
  );
