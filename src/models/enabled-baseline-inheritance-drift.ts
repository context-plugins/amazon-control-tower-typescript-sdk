import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusEnabledBaselineInheritanceDriftSchema,
  type StatusEnabledBaselineInheritanceDrift,
} from "./status-enabled-baseline-inheritance-drift.js";

export type EnabledBaselineInheritanceDrift = {
  /** The inheritance drift status for enabled baselines. */
  status?: StatusEnabledBaselineInheritanceDrift;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledBaselineInheritanceDriftSchema: Schema<EnabledBaselineInheritanceDrift> =
  s.object<EnabledBaselineInheritanceDrift>(
    {
      status: s.optional(s.lazy(() => statusEnabledBaselineInheritanceDriftSchema)),
    },
    { additionalProperties: s.json() },
  );
