import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusEnabledControlInheritanceDriftSchema,
  type StatusEnabledControlInheritanceDrift,
} from "./status-enabled-control-inheritance-drift.js";

export type EnabledControlInheritanceDrift = {
  /**
   * The status of inheritance drift for the enabled control, indicating whether inheritance
   * configuration matches expectations.
   */
  status?: StatusEnabledControlInheritanceDrift;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledControlInheritanceDriftSchema: Schema<EnabledControlInheritanceDrift> =
  s.object<EnabledControlInheritanceDrift>(
    {
      status: s.optional(s.lazy(() => statusEnabledControlInheritanceDriftSchema)),
    },
    { additionalProperties: s.json() },
  );
