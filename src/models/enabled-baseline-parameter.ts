import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnabledBaselineParameter = {
  /** A string denoting the parameter key. */
  key: string;
  /** A low-level Document object of any type (for example, a Java Object). */
  value: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledBaselineParameterSchema: Schema<EnabledBaselineParameter> =
  s.object<EnabledBaselineParameter>(
    {
      key: s.string(),
      value: s.record(s.string(), s.unknown()),
    },
    { additionalProperties: s.json() },
  );
