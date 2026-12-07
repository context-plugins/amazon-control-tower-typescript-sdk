import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enabledBaselineInheritanceDriftSchema,
  type EnabledBaselineInheritanceDrift,
} from "./enabled-baseline-inheritance-drift.js";

export type EnabledBaselineDriftTypes = {
  inheritance?: EnabledBaselineInheritanceDrift;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledBaselineDriftTypesSchema: Schema<EnabledBaselineDriftTypes> =
  s.object<EnabledBaselineDriftTypes>(
    {
      inheritance: s.optional(s.lazy(() => enabledBaselineInheritanceDriftSchema)),
    },
    { additionalProperties: s.json() },
  );
