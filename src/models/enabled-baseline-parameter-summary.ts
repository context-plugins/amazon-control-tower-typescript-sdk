import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnabledBaselineParameterSummary = {
  /** A string denoting the parameter key. */
  key: string;
  /** A low-level document object of any type (for example, a Java Object). */
  value: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledBaselineParameterSummarySchema: Schema<EnabledBaselineParameterSummary> =
  s.object<EnabledBaselineParameterSummary>(
    {
      key: s.string(),
      value: s.record(s.string(), s.unknown()),
    },
    { additionalProperties: s.json() },
  );
